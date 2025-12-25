import { Routes, Route } from 'react-router-dom'
// import { Navigate } from 'react-router-dom' // 已注释，避免重定向循环
// import { useAuth } from '@/contexts/AuthContext'
// import { getToken, getUserInfo } from '@/utils/auth'
// import Login from '@/pages/Login'
import MainLayout from '@/layouts/MainLayout'
import Dashboard from '@/pages/Dashboard'

// 受保护的路由组件 - 已注释，直接允许访问
// const ProtectedRoute: React.FC<{ children: React.ReactNode }> = ({ children }) => {
//   // 暂时禁用登录验证，直接允许访问
//   // const token = getToken()
//   // const userInfo = getUserInfo()
//   // const isAuth = !!token && !!userInfo
//   
//   // if (!isAuth) {
//   //   return <Navigate to="/login" replace />
//   // }
//   
//   return <>{children}</>
// }

export const Router = () => {
  return (
    <Routes>
      {/* 登录页面路由 - 已注释 */}
      {/* <Route path="/login" element={<Login />} /> */}
      
      {/* 直接显示仪表盘，简化路由 - 不使用 Navigate 避免循环重定向 */}
      <Route
        path="/*"
        element={<MainLayout />}
      >
        <Route index element={<Dashboard />} />
        <Route path="dashboard" element={<Dashboard />} />
        <Route path="dashboard/report" element={<Dashboard />} />
        <Route path="dashboard/energy-report" element={<Dashboard />} />
        <Route path="energy" element={<Dashboard />} />
        <Route path="query" element={<Dashboard />} />
        <Route path="query/flow" element={<Dashboard />} />
        <Route path="query/analysis" element={<Dashboard />} />
        <Route path="monitor" element={<Dashboard />} />
        <Route path="monitor/screen" element={<Dashboard />} />
        <Route path="analysis" element={<Dashboard />} />
        <Route path="analysis/device" element={<Dashboard />} />
        <Route path="analysis/data" element={<Dashboard />} />
        <Route path="threshold" element={<Dashboard />} />
        {/* 所有未定义的路由都显示 Dashboard，避免重定向到登录页 */}
        <Route path="*" element={<Dashboard />} />
      </Route>
    </Routes>
  )
}

