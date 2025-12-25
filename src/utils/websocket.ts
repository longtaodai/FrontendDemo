import { config } from '@/config'
import { getToken } from './auth'

export interface WebSocketMessage {
  type: string
  data: any
  timestamp?: number
}

export class WebSocketClient {
  private ws: WebSocket | null = null
  private url: string
  private reconnectTimer: NodeJS.Timeout | null = null
  private reconnectInterval = 5000 // 5秒重连
  private maxReconnectAttempts = 10
  private reconnectAttempts = 0
  private listeners: Map<string, Set<(data: any) => void>> = new Map()
  private onOpenCallbacks: Set<() => void> = new Set()
  private onCloseCallbacks: Set<() => void> = new Set()
  private onErrorCallbacks: Set<(error: Event) => void> = new Set()

  constructor(userId: string) {
    const token = getToken()
    this.url = `${config.wsBaseURL}/msgHandler?token=${token}&user=${userId}`
  }

  // 连接WebSocket
  connect(): void {
    if (this.ws?.readyState === WebSocket.OPEN) {
      console.log('WebSocket already connected')
      return
    }

    try {
      this.ws = new WebSocket(this.url)

      this.ws.onopen = () => {
        console.log('WebSocket连接成功')
        this.reconnectAttempts = 0
        this.onOpenCallbacks.forEach((callback) => callback())
      }

      this.ws.onmessage = (event) => {
        try {
          const message: WebSocketMessage = JSON.parse(event.data)
          this.handleMessage(message)
        } catch (error) {
          console.error('解析WebSocket消息失败:', error)
        }
      }

      this.ws.onerror = (error) => {
        console.error('WebSocket错误:', error)
        this.onErrorCallbacks.forEach((callback) => callback(error))
      }

      this.ws.onclose = () => {
        console.log('WebSocket连接关闭')
        this.onCloseCallbacks.forEach((callback) => callback())
        this.attemptReconnect()
      }
    } catch (error) {
      console.error('WebSocket连接失败:', error)
      this.attemptReconnect()
    }
  }

  // 处理消息
  private handleMessage(message: WebSocketMessage): void {
    const listeners = this.listeners.get(message.type)
    if (listeners) {
      listeners.forEach((callback) => callback(message.data))
    }
    
    // 也触发通用消息监听
    const allListeners = this.listeners.get('*')
    if (allListeners) {
      allListeners.forEach((callback) => callback(message))
    }
  }

  // 发送消息
  send(data: any): void {
    if (this.ws?.readyState === WebSocket.OPEN) {
      this.ws.send(JSON.stringify(data))
    } else {
      console.warn('WebSocket未连接，无法发送消息')
    }
  }

  // 订阅消息
  on(messageType: string, callback: (data: any) => void): () => void {
    if (!this.listeners.has(messageType)) {
      this.listeners.set(messageType, new Set())
    }
    this.listeners.get(messageType)!.add(callback)

    // 返回取消订阅函数
    return () => {
      const listeners = this.listeners.get(messageType)
      if (listeners) {
        listeners.delete(callback)
        if (listeners.size === 0) {
          this.listeners.delete(messageType)
        }
      }
    }
  }

  // 监听连接打开
  onOpen(callback: () => void): () => void {
    this.onOpenCallbacks.add(callback)
    return () => {
      this.onOpenCallbacks.delete(callback)
    }
  }

  // 监听连接关闭
  onClose(callback: () => void): () => void {
    this.onCloseCallbacks.add(callback)
    return () => {
      this.onCloseCallbacks.delete(callback)
    }
  }

  // 监听错误
  onError(callback: (error: Event) => void): () => void {
    this.onErrorCallbacks.add(callback)
    return () => {
      this.onErrorCallbacks.delete(callback)
    }
  }

  // 尝试重连
  private attemptReconnect(): void {
    if (this.reconnectAttempts >= this.maxReconnectAttempts) {
      console.error('WebSocket重连次数已达上限')
      return
    }

    this.reconnectTimer = setTimeout(() => {
      this.reconnectAttempts++
      console.log(`尝试重连WebSocket (${this.reconnectAttempts}/${this.maxReconnectAttempts})`)
      this.connect()
    }, this.reconnectInterval)
  }

  // 断开连接
  disconnect(): void {
    if (this.reconnectTimer) {
      clearTimeout(this.reconnectTimer)
      this.reconnectTimer = null
    }

    if (this.ws) {
      this.ws.close()
      this.ws = null
    }

    this.listeners.clear()
    this.onOpenCallbacks.clear()
    this.onCloseCallbacks.clear()
    this.onErrorCallbacks.clear()
  }

  // 获取连接状态
  getReadyState(): number {
    return this.ws?.readyState ?? WebSocket.CLOSED
  }

  // 是否已连接
  isConnected(): boolean {
    return this.ws?.readyState === WebSocket.OPEN
  }
}

