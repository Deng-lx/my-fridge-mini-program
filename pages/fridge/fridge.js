const storageKey = 'fridgeFoods'
const fridgeNameKey = 'fridgeName'
const { getFreshness } = require('../../utils/foodFreshness.js')

function todayText() {
  const date = new Date()
  const year = date.getFullYear()
  const month = String(date.getMonth() + 1).padStart(2, '0')
  const day = String(date.getDate()).padStart(2, '0')
  return `${year}-${month}-${day}`
}

function decorateFoods(foods) {
  return foods
    .map((food, index) => {
      const freshFood = getFreshness(food)
      return {
        ...freshFood,
        shortName: food.name.slice(0, 1),
        slot: index % 14
      }
    })
}

Page({
  data: {
    fridgeName: '偶的冰箱',
    nameDraft: '',
    showNameForm: false,
    foods: [],
    drawFoods: [],
    doorNotes: [],
    urgentFood: null,
    showForm: false,
    form: {
      name: '',
      amount: '',
      date: todayText()
    }
  },

  onShow() {
    wx.showShareMenu({
      withShareTicket: true,
      menus: ['shareAppMessage', 'shareTimeline']
    })
    this.loadFridgeName()
    this.loadFoods()
  },

  onShareAppMessage() {
    return {
      title: '偶的冰箱｜记录食材，今天吃什么不纠结',
      path: '/pages/fridge/fridge'
    }
  },

  onShareTimeline() {
    return {
      title: '偶的冰箱｜记录冰箱食材，推荐今日菜谱'
    }
  },

  loadFridgeName() {
    const fridgeName = wx.getStorageSync(fridgeNameKey) || '偶的冰箱'
    wx.setNavigationBarTitle({ title: fridgeName })
    this.setData({
      fridgeName,
      nameDraft: fridgeName
    })
  },

  loadFoods() {
    const saved = wx.getStorageSync(storageKey) || []
    const foods = decorateFoods(saved)
    const urgentFoods = [...foods].sort((a, b) => b.urgencyScore - a.urgencyScore)
    this.setData({
      foods,
      drawFoods: foods.slice(0, 14),
      doorNotes: urgentFoods.filter((food) => food.days >= 1).slice(0, 3),
      urgentFood: urgentFoods.find((food) => food.status !== 'fresh') || null
    })
  },

  toggleForm() {
    this.setData({ showForm: !this.data.showForm })
  },

  clearFoods() {
    wx.showModal({
      title: '清空冰箱',
      content: '确定要清空现在的食材吗？',
      confirmText: '清空',
      cancelText: '取消',
      success: (res) => {
        if (!res.confirm) return
        wx.setStorageSync(storageKey, [])
        this.loadFoods()
      }
    })
  },

  deleteFood(event) {
    const id = Number(event.currentTarget.dataset.id)
    const name = event.currentTarget.dataset.name
    wx.showModal({
      title: '删除食材',
      content: `确定要删掉「${name}」吗？`,
      confirmText: '删除',
      cancelText: '取消',
      success: (res) => {
        if (!res.confirm) return
        const foods = (wx.getStorageSync(storageKey) || []).filter((food) => food.id !== id)
        wx.setStorageSync(storageKey, foods)
        this.loadFoods()
      }
    })
  },

  openNameForm() {
    this.setData({
      showNameForm: true,
      nameDraft: this.data.fridgeName
    })
  },

  closeNameForm() {
    this.setData({ showNameForm: false })
  },

  onNameDraftInput(event) {
    this.setData({ nameDraft: event.detail.value })
  },

  saveFridgeName() {
    const fridgeName = this.data.nameDraft.trim() || '偶的冰箱'
    wx.setStorageSync(fridgeNameKey, fridgeName)
    wx.setNavigationBarTitle({ title: fridgeName })
    this.setData({
      fridgeName,
      nameDraft: fridgeName,
      showNameForm: false
    })
  },

  onNameInput(event) {
    this.setData({ 'form.name': event.detail.value })
  },

  onAmountInput(event) {
    this.setData({ 'form.amount': event.detail.value })
  },

  onDateChange(event) {
    this.setData({ 'form.date': event.detail.value })
  },

  addFood() {
    const name = this.data.form.name.trim()
    const amount = this.data.form.amount.trim()
    if (!name || !amount) {
      wx.showToast({ title: '先填食材和数量', icon: 'none' })
      return
    }

    const foods = wx.getStorageSync(storageKey) || []
    foods.push({
      id: Date.now(),
      name,
      amount,
      date: this.data.form.date
    })
    wx.setStorageSync(storageKey, foods)
    this.setData({
      showForm: false,
      form: { name: '', amount: '', date: todayText() }
    })
    this.loadFoods()
  }
})
