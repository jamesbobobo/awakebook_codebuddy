// pages/mine/mine.js
Page({
  data: {
    totalTodos: 0,
    completedTodos: 0,
    completionRate: 0
  },

  onShow() {
    this.loadStats()
  },

  // 加载统计数据
  loadStats() {
    const todos = wx.getStorageSync('todos') || []
    const completedTodos = todos.filter(item => item.done).length
    const totalTodos = todos.length
    const completionRate = totalTodos > 0 
      ? Math.round((completedTodos / totalTodos) * 100) 
      : 0

    this.setData({
      totalTodos,
      completedTodos,
      completionRate
    })
  },

  // 清空已完成
  clearCompleted() {
    wx.showModal({
      title: '确认清空',
      content: '确定要清空所有已完成的待办吗？',
      confirmColor: '#e64340',
      success: (res) => {
        if (res.confirm) {
          const todos = wx.getStorageSync('todos') || []
          const activeTodos = todos.filter(item => !item.done)
          
          wx.setStorageSync('todos', activeTodos)
          
          wx.showToast({
            title: '清空成功',
            icon: 'success'
          })
          
          this.loadStats()
        }
      }
    })
  },

  // 清空所有
  clearAll() {
    wx.showModal({
      title: '危险操作',
      content: '确定要清空所有待办吗？此操作不可恢复！',
      confirmColor: '#e64340',
      confirmText: '确定清空',
      success: (res) => {
        if (res.confirm) {
          wx.setStorageSync('todos', [])
          
          wx.showToast({
            title: '已清空',
            icon: 'success'
          })
          
          this.loadStats()
        }
      }
    })
  }
})
