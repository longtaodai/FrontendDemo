import React from 'react'
import ReactECharts from 'echarts-for-react'

const TimeDistributionChart: React.FC = () => {
  const option = {
    tooltip: {
      trigger: 'item',
      formatter: '{b}: {c}kWh ({d}%)',
    },
    legend: {
      orient: 'vertical',
      right: 10,
      top: 'center',
      itemWidth: 10,
      itemHeight: 10,
      formatter: (name: string) => {
        const data: { [key: string]: string } = {
          尖: '403.9kWh',
          尖峰: '282.2kWh',
          平: '1963.0kWh',
          谷: '479.1kWh',
        }
        return `${name} ${data[name] || ''}`
      },
    },
    series: [
      {
        name: '分时占比',
        type: 'pie',
        radius: ['40%', '70%'],
        avoidLabelOverlap: false,
        itemStyle: {
          borderRadius: 10,
          borderColor: '#fff',
          borderWidth: 2,
        },
        label: {
          show: true,
          formatter: '{b}\n{d}%',
        },
        emphasis: {
          label: {
            show: true,
            fontSize: 14,
            fontWeight: 'bold',
          },
        },
        data: [
          { value: 403.9, name: '尖', itemStyle: { color: '#ff4d4f' } },
          { value: 282.2, name: '尖峰', itemStyle: { color: '#1890ff' } },
          { value: 1963.0, name: '平', itemStyle: { color: '#ffd700' } },
          { value: 479.1, name: '谷', itemStyle: { color: '#52c41a' } },
        ],
      },
    ],
  }

  return (
    <ReactECharts
      option={option}
      style={{ height: '200px', width: '100%' }}
      opts={{ renderer: 'canvas' }}
    />
  )
}

export default TimeDistributionChart

