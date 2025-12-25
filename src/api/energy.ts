import request from '@/utils/request'

// 项目能源统计
export const getProjectEnergyCollect = (params?: any) => {
  return request({
    url: '/dataStatistics/queryProjectEnergyCollect.action',
    method: 'POST',
    params: { token: localStorage.getItem('iot_token') },
    data: params,
  })
}

// 时间段能源统计
export const getPeriodTimeEnergyCollect = (params?: any) => {
  return request({
    url: '/dataStatistics/queryPeriodTimeEnergyCollect.action',
    method: 'POST',
    params: { token: localStorage.getItem('iot_token') },
    data: params,
  })
}

// 分组拓扑能源统计
export const getGroupTopoEnergyCollect = (params?: any) => {
  return request({
    url: '/dataStatistics/queryGroupTopoEnergyCollect.action',
    method: 'POST',
    params: { token: localStorage.getItem('iot_token') },
    data: params,
  })
}

// 各子项总能耗
export const getEachChildTotalEnergyConsume = (params?: any) => {
  return request({
    url: '/dataStatistics/queryEachChildTotalEnergyConsume.action',
    method: 'POST',
    params: { token: localStorage.getItem('iot_token') },
    data: params,
  })
}

// 能耗查询
export const getEnergyConsume = (params?: any) => {
  return request({
    url: '/dataStatistics/queryEnergyConsume.action',
    method: 'POST',
    params: { token: localStorage.getItem('iot_token') },
    data: params,
  })
}

// 分区用能排名
export const getRankingList = (params?: any) => {
  return request({
    url: '/intelligentFireCloudPlatform/findRankingListByEquipmentOrProject.action',
    method: 'POST',
    data: params,
  })
}

// 今日和昨日报警统计
export const getTodayAndYesterdayAlarmCount = (params?: any) => {
  return request({
    url: '/intelligentFireCloudPlatform/findTodayAndYesterDayAlarmCount.action',
    method: 'POST',
    data: params,
  })
}

// 今日断路器事件统计
export const getBreakerEventTodayCount = (params?: any) => {
  return request({
    url: '/intelligentFireCloudPlatform/findBreakerEventTodayCount.action',
    method: 'POST',
    data: params,
  })
}

// 异常类型统计
export const getExceptionTypeStatistics = (params?: any) => {
  return request({
    url: '/History/dataAnalysis/queryExceptionTypeStatistics.action',
    method: 'POST',
    params: { token: localStorage.getItem('iot_token') },
    data: params,
  })
}

