// pages/index/index.js
Page({
  data: {
    todos: [],           // 所有待办
    filteredTodos: [],   // 过滤后的待办
    filterType: 'all',   // 筛选类型：all, active, done
    totalCount: 0,       // 总数
    activeCount: 0,      // 待完成数
    doneCount: 0         // 已完成数
  },

  onLoad() {
    this.loadTodos()
  },

  onShow() {
    this.loadTodos()
  },

  // 加载待办事项
  loadTodos() {
    const todos = wx.getStorageSync('todos') || []
    this.setData({
      todos: todos
    })
    this.updateStats()
    this.filterTodosByType()
  },

  // 更新统计数据
  updateStats() {
    const { todos } = this.data
    const activeCount = todos.filter(item => !item.done).length
    const doneCount = todos.filter(item => item.done).length
    
    this.setData({
      totalCount: todos.length,
      activeCount: activeCount,
      doneCount: doneCount
    })
  },

  // 筛选待办
  filterTodos(e) {
    const type = e.currentTarget.dataset.type
    this.setData({
      filterType: type
    })
    this.filterTodosByType()
  },

  // 根据类型筛选
  filterTodosByType() {
    const { todos, filterType } = this.data
    let filteredTodos = todos

    if (filterType === 'active') {
      filteredTodos = todos.filter(item => !item.done)
    } else if (filterType === 'done') {
      filteredTodos = todos.filter(item => item.done)
    }

    this.setData({
      filteredTodos: filteredTodos
    })
  },

  // 切换完成状态
  toggleTodo(e) {
    const id = e.currentTarget.dataset.id
    const { todos } = this.data
    
    const updatedTodos = todos.map(item => {
      if (item.id === id) {
        return { ...item, done: !item.done }
      }
      return item
    })

    this.saveTodos(updatedTodos)
    
    // 震动反馈
    wx.vibrateShort()
  },

  // 删除待办
  deleteTodo(e) {
    const id = e.currentTarget.dataset.id
    
    wx.showModal({
      title: '提示',
      content: '确定要删除这条待办吗？',
      confirmColor: '#e64340',
      success: (res) => {
        if (res.confirm) {
          const { todos } = this.data
          const updatedTodos = todos.filter(item => item.id !== id)
          this.saveTodos(updatedTodos)
          
          wx.showToast({
            title: '删除成功',
            icon: 'success'
          })
        }
      }
    })
  },

  // 保存待办到本地存储
  saveTodos(todos) {
    wx.setStorageSync('todos', todos)
    this.setData({
      todos: todos
    })
    this.updateStats()
    this.filterTodosByType()
  },

  // 跳转到添加页面
  goToAdd() {
    wx.navigateTo({
      url: '/pages/add/add'
    })
  },

  // 下拉刷新
  onPullDownRefresh() {
    this.loadTodos()
    setTimeout(() => {
      wx.stopPullDownRefresh()
      wx.showToast({
        title: '刷新成功',
        icon: 'success',
        duration: 1500
      })
    }, 1000)
  }
})
