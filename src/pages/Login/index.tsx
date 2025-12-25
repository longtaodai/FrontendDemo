import React, { useState, useEffect } from 'react'
import { Form, Input, Button, message } from 'antd'
import { MobileOutlined, SafetyOutlined } from '@ant-design/icons'
import { useAuth } from '@/contexts/AuthContext'
import './index.scss'

const Login: React.FC = () => {
  const [form] = Form.useForm()
  const { login, isAuthenticated } = useAuth()
  const [loading, setLoading] = useState(false)
  const [codeLoading, setCodeLoading] = useState(false)
  const [countdown, setCountdown] = useState(0)

  // 如果已登录，重定向到首页
  useEffect(() => {
    const token = localStorage.getItem('iot_token')
    const userInfo = localStorage.getItem('iot_user_info')
    if (token && userInfo) {
      // 直接跳转，不等待状态更新
      window.location.href = '/dashboard'
    }
  }, [])

  // 获取验证码（模拟，不调用真实API）
  const handleGetCode = () => {
    const phoneOrEmail = form.getFieldValue('phoneOrEmail')
    if (!phoneOrEmail) {
      message.warning('请输入手机号或邮箱')
      return
    }

    setCodeLoading(true)
    // 模拟API调用延迟
    setTimeout(() => {
      message.success('验证码已发送（演示模式：可输入任意验证码）')
      setCodeLoading(false)
      setCountdown(60)
      
      // 倒计时
      const timer = setInterval(() => {
        setCountdown((prev) => {
          if (prev <= 1) {
            clearInterval(timer)
            return 0
          }
          return prev - 1
        })
      }, 1000)
    }, 500)
  }

  // 登录（不调用真实API，直接跳转）
  const handleLogin = async (values: { phoneOrEmail: string; code: string }) => {
    try {
      setLoading(true)
      await login(values.phoneOrEmail, values.code)
      message.success('登录成功')
      // 登录成功后，状态会更新，useEffect 会自动处理跳转
    } catch (error: any) {
      message.error(error.message || '登录失败')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="login-container">
      <div className="login-box">
        <div className="login-header">
          <h1>物联网管理平台</h1>
          <p>IoT Energy Management Platform</p>
        </div>
        
        <Form
          form={form}
          name="login"
          onFinish={handleLogin}
          autoComplete="off"
          size="large"
        >
          <Form.Item
            name="phoneOrEmail"
            rules={[
              { required: true, message: '请输入手机号或邮箱' },
              {
                pattern: /^(1[3-9]\d{9}|[\w\.-]+@[\w\.-]+\.\w+)$/,
                message: '请输入正确的手机号或邮箱',
              },
            ]}
          >
            <Input
              prefix={<MobileOutlined />}
              placeholder="手机号/邮箱"
            />
          </Form.Item>

          <Form.Item
            name="code"
            rules={[{ required: true, message: '请输入验证码（演示模式：可输入任意值）' }]}
          >
            <Input
              prefix={<SafetyOutlined />}
              placeholder="验证码"
              suffix={
                <Button
                  type="link"
                  onClick={handleGetCode}
                  disabled={countdown > 0}
                  loading={codeLoading}
                >
                  {countdown > 0 ? `${countdown}秒后重试` : '获取验证码'}
                </Button>
              }
            />
          </Form.Item>

          <Form.Item>
            <Button
              type="primary"
              htmlType="submit"
              block
              loading={loading}
            >
              登录
            </Button>
          </Form.Item>
        </Form>

        <div className="login-footer">
          <a href="/register">注册</a>
        </div>
      </div>
    </div>
  )
}

export default Login

