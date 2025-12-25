import React from 'react'
import ReactECharts from 'echarts-for-react'

const EnergyAnalysisChart: React.FC = () => {
  const option = {
    tooltip: {
      trigger: 'axis',
    },
    xAxis: {
      type: 'category',
      data: ['2025-11', '2025-12'],
    },
    yAxis: {
      type: 'value',
    },
    series: [
      {
        name: '用能',
        type: 'line',
        data: [182.8, 164.6],
        smooth: true,
        itemStyle: {
          color: '#1890ff',
        },
        areaStyle: {
          color: {
            type: 'linear',
            x: 0,
            y: 0,
            x2: 0,
            y2: 1,
            colorStops: [
              {
                offset: 0,
                color: 'rgba(24, 144, 255, 0.3)',
              },
              {
                offset: 1,
                color: 'rgba(24, 144, 255, 0.1)',
              },
            ],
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

export default EnergyAnalysisChart

