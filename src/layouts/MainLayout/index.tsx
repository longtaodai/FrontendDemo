import React, { useState, useEffect } from 'react'
import { Outlet, useNavigate, useLocation } from 'react-router-dom'
import { Layout, Menu, Avatar, Dropdown, Badge, Space } from 'antd'
import type { MenuProps } from 'antd'
import {
  DashboardOutlined,
  BarChartOutlined,
  MonitorOutlined,
  FileTextOutlined,
  SettingOutlined,
  LogoutOutlined,
  UserOutlined,
  BellOutlined,
  MenuFoldOutlined,
  MenuUnfoldOutlined,
} from '@ant-design/icons'
// import { useAuth } from '@/contexts/AuthContext'
import './index.scss'

const { Header, Sider, Content } = Layout

const MainLayout: React.FC = () => {
  const [collapsed, setCollapsed] = useState(false)
  const [selectedKeys, setSelectedKeys] = useState<string[]>([])
  const navigate = useNavigate()
  const location = useLocation()
  // 暂时禁用登录验证，使用默认用户信息
  // const { user, logout } = useAuth()
  const user = { userName: '演示用户', userTel: '138****0000' }
  const logout = () => {
    console.log('退出登录（已禁用）')
  }

  // 菜单配置
  const menuItems: MenuProps['items'] = [
    {
      key: '/dashboard',
      icon: <DashboardOutlined />,
      label: '运行统计',
      children: [
        {
          key: '/dashboard/report',
          label: '运行报告',
        },
        {
          key: '/dashboard/energy-report',
          label: '用能报表',
        },
      ],
    },
    {
      key: '/energy',
      icon: <BarChartOutlined />,
      label: '能源概览',
    },
    {
      key: '/query',
      icon: <BarChartOutlined />,
      label: '用能查询',
      children: [
        {
          key: '/query/flow',
          label: '能流图',
        },
        {
          key: '/query/analysis',
          label: '用能分析',
        },
      ],
    },
    {
      key: '/monitor',
      icon: <MonitorOutlined />,
      label: '运行监测',
      children: [
        {
          key: '/monitor/screen',
          label: '用能监测大屏',
        },
      ],
    },
    {
      key: '/analysis',
      icon: <FileTextOutlined />,
      label: '运行分析',
      children: [
        {
          key: '/analysis/device',
          label: '设备数据',
        },
        {
          key: '/analysis/data',
          label: '数据分析',
        },
      ],
    },
    {
      key: '/threshold',
      icon: <SettingOutlined />,
      label: '能耗阈值管理',
    },
  ]

  // 根据当前路径设置选中菜单
  useEffect(() => {
    const path = location.pathname
    setSelectedKeys([path])
  }, [location.pathname])

  // 菜单点击
  const handleMenuClick: MenuProps['onClick'] = ({ key }) => {
    navigate(key)
  }

  // 用户下拉菜单
  const userMenuItems: MenuProps['items'] = [
    {
      key: 'profile',
      icon: <UserOutlined />,
      label: '个人中心',
    },
    {
      key: 'settings',
      icon: <SettingOutlined />,
      label: '系统设置',
    },
    {
      type: 'divider',
    },
    {
      key: 'logout',
      icon: <LogoutOutlined />,
      label: '退出登录',
      danger: true,
    },
  ]

  const handleUserMenuClick: MenuProps['onClick'] = ({ key }) => {
    if (key === 'logout') {
      logout()
    }
  }

  return (
    <Layout className={`main-layout ${collapsed ? 'sider-collapsed' : ''}`}>
      <Sider
        trigger={null}
        collapsible
        collapsed={collapsed}
        width={240}
        className="main-sider"
      >
        <div className="logo">
          {!collapsed ? (
            <span className="logo-text">物联网云平台</span>
          ) : (
            <span className="logo-icon">IoT</span>
          )}
        </div>
        <Menu
          theme="dark"
          mode="inline"
          selectedKeys={selectedKeys}
          items={menuItems}
          onClick={handleMenuClick}
        />
      </Sider>
      
      <Layout>
        <Header className="main-header">
          <div className="header-left">
            <span
              className="trigger"
              onClick={() => setCollapsed(!collapsed)}
            >
              {collapsed ? <MenuUnfoldOutlined /> : <MenuFoldOutlined />}
            </span>
            <span className="header-title">系统导航</span>
          </div>
          
          <div className="header-right">
            <Space size="large">
              <Badge count={0} showZero>
                <BellOutlined className="header-icon" />
              </Badge>
              
              <div className="system-info">
                <span className="running-days">运行 1845 天</span>
                <span className="running-status">运行</span>
              </div>
              
              <Dropdown
                menu={{
                  items: userMenuItems,
                  onClick: handleUserMenuClick,
                }}
                placement="bottomRight"
              >
                <Space className="user-info">
                  <Avatar icon={<UserOutlined />} />
                  <span>{user?.userName || '用户'}</span>
                </Space>
              </Dropdown>
            </Space>
          </div>
        </Header>
        
        <Content className="main-content">
          <Outlet />
        </Content>
      </Layout>
    </Layout>
  )
}

export default MainLayout

