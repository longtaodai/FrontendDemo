// 通用响应类型
export interface ApiResponse<T = any> {
  code: number
  message: string
  data: T
}

// 用户信息类型
export interface UserInfo {
  id: string
  userName: string
  userTel: string
  [key: string]: any
}

// 能源数据类型
export interface EnergyData {
  electricity: number
  water: number
  gas: number
  monthly: number
  yearly: number
  [key: string]: any
}

// 排名数据类型
export interface RankingData {
  name: string
  value: number
  [key: string]: any
}

// 报警数据类型
export interface AlarmData {
  todayCount: number
  yesterdayCount: number
  [key: string]: any
}

