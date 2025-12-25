import { useEffect, useRef } from 'react'
import { WebSocketClient } from '@/utils/websocket'
import { useAuth } from '@/contexts/AuthContext'

export const useWebSocket = () => {
  const { user } = useAuth()
  const wsClientRef = useRef<WebSocketClient | null>(null)

  useEffect(() => {
    if (!user?.id) return

    // 创建WebSocket连接
    const wsClient = new WebSocketClient(user.id)
    wsClientRef.current = wsClient

    // 连接WebSocket
    wsClient.connect()

    // 监听实时数据
    const unsubscribe = wsClient.on('energyUpdate', (data) => {
      console.log('收到能源数据更新:', data)
      // 这里可以更新React Query的缓存
    })

    // 监听报警消息
    const unsubscribeAlarm = wsClient.on('alarm', (data) => {
      console.log('收到报警消息:', data)
      // 这里可以显示通知
    })

    // 清理函数
    return () => {
      unsubscribe()
      unsubscribeAlarm()
      wsClient.disconnect()
    }
  }, [user?.id])

  return wsClientRef.current
}

