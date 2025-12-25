import { config } from '@/config'

export interface UserInfo {
  id: string
  userName: string
  userTel: string
  [key: string]: any
}

// 获取Token
export const getToken = (): string | null => {
  return localStorage.getItem(config.tokenKey)
}

// 设置Token
export const setToken = (token: string): void => {
  localStorage.setItem(config.tokenKey, token)
}

// 移除Token
export const removeToken = (): void => {
  localStorage.removeItem(config.tokenKey)
}

// 获取用户信息
export const getUserInfo = (): UserInfo | null => {
  try {
    const userInfo = localStorage.getItem(config.userInfoKey)
    if (!userInfo) return null
    return JSON.parse(userInfo)
  } catch (error) {
    console.error('解析用户信息失败:', error)
    return null
  }
}

// 设置用户信息
export const setUserInfo = (userInfo: UserInfo): void => {
  localStorage.setItem(config.userInfoKey, JSON.stringify(userInfo))
}

// 移除用户信息
export const removeUserInfo = (): void => {
  localStorage.removeItem(config.userInfoKey)
}

// 清除所有认证信息
export const clearAuth = (): void => {
  removeToken()
  removeUserInfo()
}

