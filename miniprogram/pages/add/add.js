// pages/add/add.js
Page({
  data: {
    todoTitle: '',
    quickTags: [
      '📚 学习任务',
      '💼 工作事项',
      '🏃 运动健身',
      '🛒 购物清单',
      '📞 打电话',
      '✈️ 旅行计划'
    ]
  },

  // 输入框输入事件
  onInput(e) {
    this.setData({
      todoTitle: e.detail.value
    })
  },

  // 选择快捷标签
  selectTag(e) {
    const tag = e.currentTarget.dataset.tag
    const currentTitle = this.data.todoTitle
    
    // 如果已有内容，添加换行
    const newTitle = currentTitle ? `${currentTitle}\n${tag}` : tag
    
    this.setData({
      todoTitle: newTitle
    })
    
    wx.vibrateShort()
  },

  // 提交
  submit() {
    const { todoTitle } = this.data
    
    // 验证输入
    if (!todoTitle.trim()) {
      wx.showToast({
        title: '请输入待办内容',
        icon: 'none'
      })
      return
    }

    // 获取现有待办
    const todos = wx.getStorageSync('todos') || []
    
    // 创建新待办
    const newTodo = {
      id: Date.now(),
      title: todoTitle.trim(),
      done: false,
      createTime: this.formatTime(new Date())
    }
    
    // 添加到数组开头
    todos.unshift(newTodo)
    
    // 保存到本地存储
    wx.setStorageSync('todos', todos)
    
    // 显示成功提示
    wx.showToast({
      title: '添加成功',
      icon: 'success',
      duration: 1500
    })
    
    // 震动反馈
    wx.vibrateShort()
    
    // 延迟返回
    setTimeout(() => {
      wx.navigateBack()
    }, 1500)
  },

  // 取消
  cancel() {
    const { todoTitle } = this.data
    
    // 如果有内容，确认是否放弃
    if (todoTitle.trim()) {
      wx.showModal({
        title: '提示',
        content: '确定要放弃编辑吗？',
        confirmColor: '#e64340',
        success: (res) => {
          if (res.confirm) {
            wx.navigateBack()
          }
        }
      })
    } else {
      wx.navigateBack()
    }
  },

  // 格式化时间
  formatTime(date) {
    const year = date.getFullYear()
    const month = String(date.getMonth() + 1).padStart(2, '0')
    const day = String(date.getDate()).padStart(2, '0')
    const hour = String(date.getHours()).padStart(2, '0')
    const minute = String(date.getMinutes()).padStart(2, '0')
    
    return `${year}-${month}-${day} ${hour}:${minute}`
  }
})
