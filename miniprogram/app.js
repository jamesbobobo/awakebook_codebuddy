// app.js
App({
  onLaunch() {
    console.log('小程序启动')
    // 初始化本地存储
    const todos = wx.getStorageSync('todos')
    if (!todos) {
      wx.setStorageSync('todos', [])
    }
  },

  onShow() {
    console.log('小程序显示')
  },

  globalData: {
    userInfo: null,
    version: '1.0.0'
  }
})
