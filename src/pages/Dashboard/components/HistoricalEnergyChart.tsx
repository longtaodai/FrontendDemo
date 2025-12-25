import React from 'react'
import ReactECharts from 'echarts-for-react'

const HistoricalEnergyChart: React.FC = () => {
  // 生成31天的数据
  const days = Array.from({ length: 31 }, (_, i) => `${i + 1}日`)
  const data2025_11 = Array.from({ length: 31 }, () => Math.random() * 200 + 100)
  const data2025_12 = Array.from({ length: 31 }, () => Math.random() * 200 + 100)

  const option = {
    tooltip: {
      trigger: 'axis',
    },
    legend: {
      data: ['2025-11', '2025-12'],
      bottom: 0,
    },
    grid: {
      left: '3%',
      right: '4%',
      bottom: '15%',
      top: '10%',
      containLabel: true,
    },
    xAxis: {
      type: 'category',
      data: days,
      axisLabel: {
        rotate: 45,
        fontSize: 10,
      },
    },
    yAxis: {
      type: 'value',
      name: '用能kW·h',
    },
    series: [
      {
        name: '2025-11',
        type: 'bar',
        data: data2025_11,
        itemStyle: {
          color: '#1890ff',
        },
      },
      {
        name: '2025-12',
        type: 'bar',
        data: data2025_12,
        itemStyle: {
          color: '#52c41a',
        },
      },
    ],
  }

  return (
    <ReactECharts
      option={option}
      style={{ height: '300px', width: '100%' }}
      opts={{ renderer: 'canvas' }}
    />
  )
}

export default HistoricalEnergyChart

