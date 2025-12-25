import React from 'react'
import ReactECharts from 'echarts-for-react'

interface EnergyRankingChartProps {
  data: Array<{
    name: string
    value: number
  }>
}

const EnergyRankingChart: React.FC<EnergyRankingChartProps> = ({ data }) => {
  const chartData = data.length > 0 ? data : [
    { name: '配电室总间', value: 43219.7 },
    { name: '其他区域', value: 9553.0 },
    { name: '未分配', value: 0.0 },
  ]

  const option = {
    tooltip: {
      trigger: 'axis',
      axisPointer: {
        type: 'shadow',
      },
    },
    grid: {
      left: '3%',
      right: '4%',
      bottom: '3%',
      containLabel: true,
    },
    xAxis: {
      type: 'category',
      data: chartData.map((item) => item.name),
      axisLabel: {
        rotate: 45,
      },
    },
    yAxis: {
      type: 'value',
      max: 50000,
    },
    series: [
      {
        name: '用能',
        type: 'bar',
        data: chartData.map((item) => item.value),
        itemStyle: {
          color: '#1890ff',
        },
        label: {
          show: true,
          position: 'top',
          formatter: '{c}',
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

export default EnergyRankingChart

