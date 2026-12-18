function todayText() {
  const date = new Date()
  const month = String(date.getMonth() + 1).padStart(2, '0')
  const day = String(date.getDate()).padStart(2, '0')
  return `${date.getFullYear()}-${month}-${day}`
}

function parseAmount(text) {
  const raw = String(text || '').trim()
  if (!raw) return null
  const numberMap = {
    半: 0.5,
    一: 1,
    二: 2,
    两: 2,
    三: 3,
    四: 4,
    五: 5,
    六: 6,
    七: 7,
    八: 8,
    九: 9,
    十: 10
  }
  const match = raw.match(/(\d+(?:\.\d+)?|半|一|二|两|三|四|五|六|七|八|九|十)\s*(kg|KG|g|G|克|千克|斤|个|颗|只|条|块|包|袋|盒|瓶)/)
  if (!match) return null
  let value = numberMap[match[1]] || Number(match[1])
  let unit = match[2].toLowerCase()
  if (unit === 'kg' || unit === '千克') {
    value *= 1000
    unit = 'g'
  }
  if (unit === '克') unit = 'g'
  if (unit === '斤') {
    value *= 500
    unit = 'g'
  }
  return { value, unit }
}

function formatAmount(value, unit) {
  const pretty = Number.isInteger(value) ? value : Number(value.toFixed(1))
  return `${pretty}${unit}`
}

function deductFridgeFoods(fridgeFoods, usedFoods) {
  const nextFoods = fridgeFoods.slice()
  usedFoods.forEach((usedFood) => {
    const usedAmount = parseAmount(usedFood.amount)
    if (!usedAmount) return
    const index = nextFoods.findIndex((food) => food.name === usedFood.name)
    if (index < 0) return
    const storedAmount = parseAmount(nextFoods[index].amount)
    if (!storedAmount || storedAmount.unit !== usedAmount.unit) return
    const left = storedAmount.value - usedAmount.value
    if (left <= 0) {
      nextFoods.splice(index, 1)
      return
    }
    nextFoods[index] = {
      ...nextFoods[index],
      amount: formatAmount(left, storedAmount.unit)
    }
  })
  return nextFoods
}

function uniqueFoods(foods) {
  const names = []
  foods.forEach((food) => {
    if (food.name && !names.includes(food.name)) {
      names.push(food.name)
    }
  })
  return names.map((name) => ({ name, checked: false }))
}

function formatRecord(record) {
  const usedFoods = record.usedFoods && record.usedFoods.length
    ? record.usedFoods
    : [{ name: record.food, amount: record.amount }]
  return {
    ...record,
    usedText: usedFoods
      .filter((item) => item.name)
      .map((item) => `${item.name}${item.amount ? ` ${item.amount}` : ''}`)
      .join('、')
  }
}

Page({
  data: {
    dish: '',
    foods: [],
    selectedFoods: [],
    selectedUsages: [],
    extraUsages: [],
    usageMap: {},
    records: []
  },

  onShow() {
    wx.showShareMenu({
      withShareTicket: true,
      menus: ['shareAppMessage', 'shareTimeline']
    })
    const foods = wx.getStorageSync('fridgeFoods') || []
    const records = wx.getStorageSync('foodRecords') || []
    this.setData({
      foods: uniqueFoods(foods),
      selectedFoods: [],
      selectedUsages: [],
      extraUsages: [],
      usageMap: {},
      records: records.map(formatRecord)
    })
  },

  onShareAppMessage() {
    return {
      title: '偶的冰箱｜记下每天吃了什么',
      path: '/pages/fridge/fridge'
    }
  },

  onShareTimeline() {
    return {
      title: '偶的冰箱｜记录食材和每日用餐'
    }
  },

  onDishInput(event) {
    this.setData({ dish: event.detail.value })
  },

  onFoodChange(event) {
    const selectedFoods = event.detail.value
    const usageMap = { ...this.data.usageMap }
    selectedFoods.forEach((name) => {
      if (!usageMap[name]) {
        usageMap[name] = ''
      }
    })
    Object.keys(usageMap).forEach((name) => {
      if (!selectedFoods.includes(name)) {
        delete usageMap[name]
      }
    })
    this.setData({
      selectedFoods,
      selectedUsages: selectedFoods.map((name) => ({
        name,
        amount: usageMap[name] || ''
      })),
      usageMap,
      foods: this.data.foods.map((food) => ({
        ...food,
        checked: selectedFoods.includes(food.name)
      }))
    })
  },

  onUsageInput(event) {
    const name = event.currentTarget.dataset.name
    const amount = event.detail.value
    this.setData({
      [`usageMap.${name}`]: amount,
      selectedUsages: this.data.selectedUsages.map((item) => (
        item.name === name ? { ...item, amount } : item
      ))
    })
  },

  addExtraFood() {
    const extraUsages = this.data.extraUsages.concat({
      id: Date.now(),
      name: '',
      amount: '',
      remainingAmount: '',
      saveToFridge: false
    })
    this.setData({ extraUsages })
  },

  removeExtraFood(event) {
    const id = Number(event.currentTarget.dataset.id)
    this.setData({
      extraUsages: this.data.extraUsages.filter((item) => item.id !== id)
    })
  },

  onExtraNameInput(event) {
    const id = Number(event.currentTarget.dataset.id)
    const name = event.detail.value
    this.setData({
      extraUsages: this.data.extraUsages.map((item) => (
        item.id === id ? { ...item, name } : item
      ))
    })
  },

  onExtraAmountInput(event) {
    const id = Number(event.currentTarget.dataset.id)
    const amount = event.detail.value
    this.setData({
      extraUsages: this.data.extraUsages.map((item) => (
        item.id === id ? { ...item, amount } : item
      ))
    })
  },

  onExtraRemainingInput(event) {
    const id = Number(event.currentTarget.dataset.id)
    const remainingAmount = event.detail.value
    this.setData({
      extraUsages: this.data.extraUsages.map((item) => (
        item.id === id ? { ...item, remainingAmount } : item
      ))
    })
  },

  onExtraSaveChange(event) {
    const id = Number(event.currentTarget.dataset.id)
    const saveToFridge = event.detail.value
    this.setData({
      extraUsages: this.data.extraUsages.map((item) => (
        item.id === id ? { ...item, saveToFridge } : item
      ))
    })
  },

  saveRecord() {
    const boughtFoods = this.data.extraUsages
      .map((food) => ({
        name: food.name.trim(),
        amount: food.amount.trim(),
        remainingAmount: (food.remainingAmount || '').trim(),
        isExtra: true,
        saveToFridge: food.saveToFridge
      }))
      .filter((food) => food.name || food.amount)
    if (!this.data.dish || (this.data.selectedFoods.length === 0 && boughtFoods.length === 0)) {
      wx.showToast({ title: '先把记录填完整', icon: 'none' })
      return
    }
    const usedFoods = this.data.selectedUsages.concat(boughtFoods)
    if (usedFoods.some((food) => !food.amount)) {
      wx.showToast({ title: '每样食材都写一下用量', icon: 'none' })
      return
    }
    if (usedFoods.some((food) => !food.name)) {
      wx.showToast({ title: '新买食材也要写名字', icon: 'none' })
      return
    }
    if (boughtFoods.some((food) => food.saveToFridge && !food.remainingAmount)) {
      wx.showToast({ title: '写一下剩下多少', icon: 'none' })
      return
    }

    const records = wx.getStorageSync('foodRecords') || []
    records.unshift({
      id: Date.now(),
      dish: this.data.dish,
      usedFoods,
      food: usedFoods[0].name,
      amount: usedFoods.map((food) => `${food.name}${food.amount}`).join('、'),
      date: todayText()
    })
    wx.setStorageSync('foodRecords', records)

    let fridgeFoods = deductFridgeFoods(wx.getStorageSync('fridgeFoods') || [], this.data.selectedUsages)
    const foodsToFridge = boughtFoods.filter((food) => food.saveToFridge)
    if (foodsToFridge.length > 0) {
      foodsToFridge.forEach((food, index) => {
        fridgeFoods.push({
          id: Date.now() + index,
          name: food.name,
          amount: food.remainingAmount,
          date: todayText()
        })
      })
    }
    wx.setStorageSync('fridgeFoods', fridgeFoods)

    this.setData({
      dish: '',
      selectedFoods: [],
      selectedUsages: [],
      extraUsages: [],
      usageMap: {},
      foods: uniqueFoods(fridgeFoods),
      records: records.map(formatRecord)
    })
  },

  deleteRecord(event) {
    const id = Number(event.currentTarget.dataset.id)
    wx.showModal({
      title: '删除记录',
      content: '确定要删掉这一条吃饭记录吗？',
      confirmText: '删除',
      cancelText: '取消',
      success: (res) => {
        if (!res.confirm) return
        const records = (wx.getStorageSync('foodRecords') || []).filter((record) => record.id !== id)
        wx.setStorageSync('foodRecords', records)
        this.setData({ records: records.map(formatRecord) })
      }
    })
  }
})
