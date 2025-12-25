// 应用配置
export const config = {
  // API基础URL
  apiBaseURL: import.meta.env.VITE_API_BASE_URL || 'https://www.iot-safe.com:8443',
  
  // WebSocket URL
  wsBaseURL: import.meta.env.VITE_WS_BASE_URL || 'wss://www.iot-safe.com:8443',
  
  // 高德地图Key
  amapKey: import.meta.env.VITE_AMAP_KEY || 'df08b9775f1b5949a902daf1696e6560',
  
  // Token存储Key
  tokenKey: 'iot_token',
  userInfoKey: 'iot_user_info',
  
  // 请求超时时间
  requestTimeout: 30000,
  
  // 分页配置
  pagination: {
    pageSize: 10,
    pageSizeOptions: ['10', '20', '50', '100'],
  },
}

