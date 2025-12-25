import React from 'react'
import ReactECharts from 'echarts-for-react'

const ItemizedEnergyChart: React.FC = () => {
  const option = {
    tooltip: {
      trigger: 'item',
      formatter: '{b}: {c} ({d}%)',
    },
    series: [
      {
        name: '分项用能',
        type: 'pie',
        radius: '60%',
        data: [
          { value: 35.07, name: '照明插座', itemStyle: { color: '#1890ff' } },
          { value: 25, name: '特殊用电', itemStyle: { color: '#52c41a' } },
          { value: 20, name: '动力设备', itemStyle: { color: '#faad14' } },
          { value: 19.93, name: '空调', itemStyle: { color: '#ff4d4f' } },
        ],
        label: {
          show: true,
          formatter: '{b}\n{d}%',
        },
        emphasis: {
          itemStyle: {
            shadowBlur: 10,
            shadowOffsetX: 0,
            shadowColor: 'rgba(0, 0, 0, 0.5)',
          },
        },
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

export default ItemizedEnergyChart

