import { BrowserRouter } from 'react-router-dom'
import { Router } from './router'
// import { AuthProvider } from './contexts/AuthContext'

function App() {
  return (
    <BrowserRouter>
      {/* AuthProvider - 已注释，暂时不需要登录验证 */}
      {/* <AuthProvider> */}
        <Router />
      {/* </AuthProvider> */}
    </BrowserRouter>
  )
}

export default App

