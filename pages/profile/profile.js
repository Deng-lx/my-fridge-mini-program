const { getFreshness } = require('../../utils/foodFreshness.js')
const { estimateRecordCalories, isWithinDays } = require('../../utils/calorieEstimator.js')

Page({
  data: {
    wasteCount: 0,
    recordCount: 0,
    calories: 0,
    calorieDetails: [],
    wasteFoods: []
  },

  onShow() {
    wx.showShareMenu({
      withShareTicket: true,
      menus: ['shareAppMessage', 'shareTimeline']
    })
    const foods = wx.getStorageSync('fridgeFoods') || []
    const records = (wx.getStorageSync('foodRecords') || []).filter((record) => isWithinDays(record.date, 7))
    const wasteFoods = foods
      .map((food) => getFreshness(food))
      .filter((food) => food.status === 'danger')
    const calorieDetails = records.map((record) => ({
      id: record.id,
      dish: record.dish,
      calories: estimateRecordCalories(record)
    }))

    this.setData({
      wasteFoods,
      wasteCount: wasteFoods.length,
      recordCount: records.length,
      calorieDetails,
      calories: calorieDetails.reduce((sum, item) => sum + item.calories, 0)
    })
  },

  onShareAppMessage() {
    return {
      title: '偶的冰箱｜少浪费一点，今天吃好一点',
      path: '/pages/fridge/fridge'
    }
  },

  onShareTimeline() {
    return {
      title: '偶的冰箱｜少浪费一点，今天吃好一点'
    }
  }
})
