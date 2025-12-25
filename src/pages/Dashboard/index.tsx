import React, { useState } from 'react'
import { Row, Col, Card, Statistic, Select, Table, Tag, Space, Typography } from 'antd'
import {
  ThunderboltOutlined,
  DropboxOutlined,
  FireOutlined,
  AlertOutlined,
  CheckCircleOutlined,
  DisconnectOutlined,
  CloseCircleOutlined,
  PhoneOutlined,
  UserOutlined,
} from '@ant-design/icons'
import EnergyRankingChart from './components/EnergyRankingChart'
import EnergyAnalysisChart from './components/EnergyAnalysisChart'
import TimeDistributionChart from './components/TimeDistributionChart'
import ItemizedEnergyChart from './components/ItemizedEnergyChart'
import HistoricalEnergyChart from './components/HistoricalEnergyChart'
import './index.scss'

const { Option } = Select
const { Text } = Typography

const Dashboard: React.FC = () => {
  const [timeRange, setTimeRange] = useState('同比')
  const [energyType, setEnergyType] = useState('电')

  // 设备类型统计表格数据
  const equipmentColumns = [
    {
      title: '名称',
      dataIndex: 'name',
      key: 'name',
    },
    {
      title: '正常',
      dataIndex: 'normal',
      key: 'normal',
      align: 'center' as const,
    },
    {
      title: '离线',
      dataIndex: 'offline',
      key: 'offline',
      align: 'center' as const,
    },
    {
      title: '故障',
      dataIndex: 'fault',
      key: 'fault',
      align: 'center' as const,
    },
    {
      title: '报警',
      dataIndex: 'alarm',
      key: 'alarm',
      align: 'center' as const,
    },
  ]

  const equipmentData = [
    { key: '1', name: '电...', normal: 9, offline: 0, fault: 0, alarm: 0 },
    { key: '2', name: '网关', normal: 8, offline: 0, fault: 0, alarm: 0 },
  ]

  return (
    <div className="dashboard">
      <Row gutter={[16, 16]}>
        {/* 用能统计 */}
        <Col xs={24} lg={8}>
          <Card
            title={
              <span>
                <span className="card-icon">◆</span> 用能统计
              </span>
            }
            extra={
              <Select
                value={timeRange}
                onChange={setTimeRange}
                style={{ width: 100 }}
                size="small"
              >
                <Option value="同比">同比</Option>
                <Option value="环比">环比</Option>
              </Select>
            }
            className="dashboard-card"
          >
            <Space direction="vertical" size="middle" style={{ width: '100%' }}>
              <div>
                <div className="stat-label">类别</div>
                <div className="energy-category">
                  <div className="energy-item">
                    <div className="energy-title">用电 (kW·h)</div>
                    <div className="energy-data">
                      <span className="energy-label">年度</span>
                      <Statistic
                        value={52772.7}
                        precision={1}
                        valueStyle={{ fontSize: 14, color: '#3f8600' }}
                        suffix={
                          <span className="trend-down">-16.82%</span>
                        }
                      />
                    </div>
                    <div className="energy-data">
                      <span className="energy-label">月度</span>
                      <Statistic
                        value={2975.1}
                        precision={1}
                        valueStyle={{ fontSize: 14, color: '#3f8600' }}
                        suffix={
                          <span className="trend-down">-53.57%</span>
                        }
                      />
                    </div>
                  </div>
                  
                  <div className="energy-item">
                    <div className="energy-title">用水 (t)</div>
                    <div className="energy-data">
                      <span className="energy-label">年度</span>
                      <Statistic
                        value={0.0}
                        precision={1}
                        valueStyle={{ fontSize: 14, color: '#3f8600' }}
                        suffix={<span className="trend-down">0%</span>}
                      />
                    </div>
                    <div className="energy-data">
                      <span className="energy-label">月度</span>
                      <Statistic
                        value={0.0}
                        precision={1}
                        valueStyle={{ fontSize: 14, color: '#3f8600' }}
                        suffix={<span className="trend-down">0%</span>}
                      />
                    </div>
                  </div>

                  <div className="energy-item">
                    <div className="energy-title">用气 (m³)</div>
                    <div className="energy-data">
                      <span className="energy-label">年度</span>
                      <Statistic
                        value={0.0}
                        precision={1}
                        valueStyle={{ fontSize: 14, color: '#3f8600' }}
                        suffix={<span className="trend-down">0%</span>}
                      />
                    </div>
                    <div className="energy-data">
                      <span className="energy-label">月度</span>
                      <Statistic
                        value={0.0}
                        precision={1}
                        valueStyle={{ fontSize: 14, color: '#3f8600' }}
                        suffix={<span className="trend-down">0%</span>}
                      />
                    </div>
                  </div>

                  <div className="energy-item">
                    <div className="energy-title">CO2排放 (t) / 折标煤 (tce)</div>
                    <div className="energy-data">
                      <span className="energy-label">年度</span>
                      <Statistic
                        value={31875.5}
                        precision={1}
                        valueStyle={{ fontSize: 14, color: '#3f8600' }}
                        suffix={<span className="trend-down">-24.3%</span>}
                      />
                    </div>
                    <div className="energy-data">
                      <span className="energy-label">月度</span>
                      <Statistic
                        value={1797.5}
                        precision={1}
                        valueStyle={{ fontSize: 14, color: '#3f8600' }}
                        suffix={<span className="trend-down">-53.56%</span>}
                      />
                    </div>
                  </div>
                </div>
              </div>
            </Space>
          </Card>
        </Col>

        {/* 设备类型统计 */}
        <Col xs={24} lg={8}>
          <Card
            title={
              <span>
                <span className="card-icon">◆</span> 设备类型统计
              </span>
            }
            className="dashboard-card"
          >
            <Table
              columns={equipmentColumns}
              dataSource={equipmentData}
              pagination={false}
              size="small"
              className="equipment-table"
            />
            <div className="equipment-metrics">
              <div className="metric-item">
                <span className="metric-value">5.18</span>
                <span className="trend-down">-43.85%</span>
              </div>
              <div className="metric-item">
                <span className="metric-value">365.4</span>
                <span className="trend-down">-53.6%</span>
              </div>
            </div>
          </Card>
        </Col>

        {/* 项目信息 */}
        <Col xs={24} lg={8}>
          <Card
            title={
              <span>
                <span className="card-icon">◆</span> 项目信息
              </span>
            }
            className="dashboard-card"
            extra={
              <Space>
                <span className="card-extra-icon">⚙</span>
                <ThunderboltOutlined />
                <span>🔍</span>
                <span>📄</span>
                <UserOutlined />
              </Space>
            }
          >
            <Space direction="vertical" size="small" style={{ width: '100%' }}>
              <div className="project-info-item">
                <Text type="secondary">项目名称：</Text>
                <Text strong>能源管理项目</Text>
              </div>
              <div className="project-info-item">
                <Text type="secondary">所属上级：</Text>
                <Text>演示平台</Text>
              </div>
              <div className="project-info-item">
                <Text type="secondary">项目安全负责人：</Text>
                <Text>陈先生</Text>
                <PhoneOutlined style={{ marginLeft: 8, color: '#1890ff' }} />
                <Text type="secondary" style={{ marginLeft: 4 }}>17717042977</Text>
              </div>
              <div className="project-info-item">
                <Text type="secondary">项目类型：</Text>
                <Tag color="blue">重点单位</Tag>
              </div>
            </Space>
          </Card>
        </Col>

        {/* 用能分析 */}
        <Col xs={24} lg={8}>
          <Card
            title={
              <span>
                <span className="card-icon">◆</span> 用能分析
              </span>
            }
            className="dashboard-card"
            extra={
              <Space>
                <Select defaultValue="日" style={{ width: 60 }} size="small">
                  <Option value="日">日</Option>
                  <Option value="周">周</Option>
                  <Option value="月">月</Option>
                </Select>
                <Select defaultValue="电" style={{ width: 60 }} size="small">
                  <Option value="电">电</Option>
                  <Option value="水">水</Option>
                  <Option value="气">气</Option>
                </Select>
              </Space>
            }
          >
            <Space direction="vertical" size="middle" style={{ width: '100%' }}>
              <div>
                <div className="stat-label">今日用能 (kW·h)</div>
                <Statistic
                  value={0}
                  valueStyle={{ fontSize: 24, color: '#666' }}
                  prefix={<span style={{ fontSize: 16 }}>📅</span>}
                />
              </div>
              <div>
                <div className="stat-label">昨日用能 (kW·h) 季比昨日</div>
                <Statistic
                  value={0}
                  valueStyle={{ fontSize: 24, color: '#666' }}
                  suffix={<span className="trend-down">-</span>}
                />
              </div>
            </Space>
          </Card>
        </Col>

        {/* 分区用能排名 */}
        <Col xs={24} lg={10}>
          <Card
            title={
              <span>
                <span className="card-icon">◆</span> 分区用能排名
              </span>
            }
            className="dashboard-card"
          >
            <EnergyRankingChart data={[]} />
          </Card>
        </Col>

        {/* 近一周事件 */}
        <Col xs={24} lg={6}>
          <Card
            title={
              <span>
                <span className="card-icon">◆</span> 近一周事件
              </span>
            }
            className="dashboard-card"
          >
            <div className="event-status">
              <CheckCircleOutlined style={{ fontSize: 64, color: '#52c41a' }} />
              <p>近一周整体运作和维护情况良好</p>
            </div>
          </Card>
        </Col>

        {/* 历史用能 */}
        <Col xs={24} lg={8}>
          <Card
            title={
              <span>
                <span className="card-icon">◆</span> 历史用能
              </span>
            }
            className="dashboard-card"
            extra={
              <Space>
                <Select defaultValue="环比" style={{ width: 70 }} size="small">
                  <Option value="环比">环比</Option>
                  <Option value="同比">同比</Option>
                </Select>
                <Select defaultValue="月" style={{ width: 60 }} size="small">
                  <Option value="月">月</Option>
                  <Option value="周">周</Option>
                </Select>
                <Select defaultValue="电" style={{ width: 60 }} size="small">
                  <Option value="电">电</Option>
                  <Option value="水">水</Option>
                  <Option value="气">气</Option>
                </Select>
              </Space>
            }
          >
            <HistoricalEnergyChart />
          </Card>
        </Col>

        {/* 分时占比 */}
        <Col xs={24} lg={8}>
          <Card
            title={
              <span>
                <span className="card-icon">◆</span> 分时占比
              </span>
            }
            className="dashboard-card"
          >
            <TimeDistributionChart />
          </Card>
        </Col>

        {/* 今日事件统计 */}
        <Col xs={24} lg={4}>
          <Card
            title={
              <span>
                <span className="card-icon">◆</span> 今日事件统计
              </span>
            }
            className="dashboard-card"
          >
            <Space direction="vertical" size="middle" style={{ width: '100%' }}>
              <div className="event-stat-item">
                <AlertOutlined style={{ fontSize: 20, color: '#ff4d4f' }} />
                <span>报警</span>
                <span className="event-count">0次</span>
              </div>
              <div className="event-stat-item">
                <ThunderboltOutlined style={{ fontSize: 20, color: '#faad14' }} />
                <span>跳闸</span>
                <span className="event-count">0次</span>
              </div>
              <div className="event-stat-item">
                <CheckCircleOutlined style={{ fontSize: 20, color: '#52c41a' }} />
                <span>合闸</span>
                <span className="event-count">0次</span>
              </div>
              <div className="event-stat-item">
                <DisconnectOutlined style={{ fontSize: 20, color: '#1890ff' }} />
                <span>漏电自检次数</span>
                <span className="event-count">0次</span>
              </div>
            </Space>
          </Card>
        </Col>

        {/* 分项用能 */}
        <Col xs={24} lg={4}>
          <Card
            title={
              <span>
                <span className="card-icon">◆</span> 分项用能
              </span>
            }
            className="dashboard-card"
            extra={
              <Space>
                <span style={{ cursor: 'pointer' }}>?</span>
                <span style={{ cursor: 'pointer' }}>✏</span>
              </Space>
            }
          >
            <ItemizedEnergyChart />
          </Card>
        </Col>
      </Row>
    </div>
  )
}

export default Dashboard
