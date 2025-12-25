import request from '@/utils/request'

// 获取验证码
export const getVerificationCode = (phoneOrEmail: string) => {
  return request({
    url: '/api/sendVerificationCode',
    method: 'POST',
    data: { phoneOrEmail },
  })
}

// 登录
export const loginApi = (phoneOrEmail: string, code: string) => {
  return request({
    url: '/user/loginZsdCloud.action',
    method: 'POST',
    data: { phoneOrEmail, code },
  })
}

// 登出
export const logoutApi = () => {
  return request({
    url: '/user/logout.action',
    method: 'POST',
  })
}

