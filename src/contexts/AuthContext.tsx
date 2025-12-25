import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react'
import { useNavigate } from 'react-router-dom'
import { UserInfo, getToken, getUserInfo, setToken, setUserInfo, clearAuth } from '@/utils/auth'

interface AuthContextType {
  user: UserInfo | null
  token: string | null
  isAuthenticated: boolean
  login: (phoneOrEmail: string, code: string) => Promise<void>
  logout: () => void
  updateUser: (userInfo: UserInfo) => void
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

export const AuthProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<UserInfo | null>(getUserInfo())
  const [token, setTokenState] = useState<string | null>(getToken())
  const navigate = useNavigate()

  useEffect(() => {
    // 检查是否有token
    const storedToken = getToken()
    const storedUser = getUserInfo()
    
    if (storedToken && storedUser) {
      setTokenState(storedToken)
      setUser(storedUser)
    }
  }, [])

  const login = async (phoneOrEmail: string, _code: string) => {
    // 演示模式：不调用真实API，直接设置假数据并跳转
    const mockToken = 'mock_token_' + Date.now()
    const mockUserInfo: UserInfo = {
      id: '1868564789012987277',
      userName: phoneOrEmail.includes('@') 
        ? phoneOrEmail.split('@')[0] 
        : phoneOrEmail.replace(/(\d{3})\d{4}(\d{4})/, '$1****$2'),
      userTel: phoneOrEmail,
    }
    
    // 先保存到 localStorage（同步操作）
    setToken(mockToken)
    setUserInfo(mockUserInfo)
    
    // 验证保存是否成功
    const savedToken = getToken()
    const savedUser = getUserInfo()
    console.log('登录后保存验证:', { savedToken: !!savedToken, savedUser: !!savedUser })
    
    // 立即更新状态（同步操作）
    setTokenState(mockToken)
    setUser(mockUserInfo)
    
    // 使用 window.location 强制刷新，确保路由守卫能读取到最新的 localStorage
    window.location.href = '/dashboard'
  }

  const logout = () => {
    clearAuth()
    setUser(null)
    setTokenState(null)
    navigate('/login')
  }

  const updateUser = (userInfo: UserInfo) => {
    setUserInfo(userInfo)
    setUser(userInfo)
  }

  const value: AuthContextType = {
    user,
    token,
    isAuthenticated: !!token && !!user,
    login,
    logout,
    updateUser,
  }

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export const useAuth = (): AuthContextType => {
  const context = useContext(AuthContext)
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider')
  }
  return context
}

