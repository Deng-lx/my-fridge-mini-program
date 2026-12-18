const { getFreshness } = require('../../utils/foodFreshness.js')

const mealOptions = [
  { label: '一菜一汤', dishes: 1, soups: 1 },
  { label: '两菜一汤', dishes: 2, soups: 1 },
  { label: '三菜一汤', dishes: 3, soups: 1 },
  { label: '四菜一汤', dishes: 4, soups: 1 },
  { label: '五菜一汤', dishes: 5, soups: 1 },
  { label: '两菜', dishes: 2, soups: 0 },
  { label: '自选', dishes: 4, soups: 1, custom: true }
]

const dishLibrary = [
  { name: '蒜蓉小白菜', type: 'dish', keys: ['小白菜'], buy: ['蒜'] },
  { name: '清炒时蔬', type: 'dish', keys: ['青菜'], buy: ['蒜'] },
  { name: '蚝油生菜', type: 'dish', keys: ['生菜'], buy: ['蚝油'] },
  { name: '手撕包菜', type: 'dish', keys: ['包菜'], buy: ['干辣椒'] },
  { name: '番茄炒蛋', type: 'dish', keys: ['番茄', '鸡蛋'], buy: [] },
  { name: '酸辣土豆丝', type: 'dish', keys: ['土豆'], buy: ['青椒'] },
  { name: '地三鲜', type: 'dish', keys: ['土豆', '茄子', '青椒'], buy: [] },
  { name: '干煸豆角', type: 'dish', keys: ['豆角'], buy: ['蒜', '干辣椒'] },
  { name: '清炒西兰花', type: 'dish', keys: ['西兰花'], buy: ['蒜'] },
  { name: '凉拌黄瓜', type: 'dish', keys: ['黄瓜'], buy: ['蒜'] },
  { name: '黄瓜虾仁沙拉', type: 'dish', keys: ['黄瓜', '虾'], buy: ['生菜'] },
  { name: '鸡胸肉沙拉', type: 'dish', keys: ['鸡肉'], buy: ['生菜', '黄瓜'] },
  { name: '黄瓜炒鸡蛋', type: 'dish', keys: ['黄瓜', '鸡蛋'], buy: [] },
  { name: '肉末茄子', type: 'dish', keys: ['茄子', '猪肉'], buy: ['葱'] },
  { name: '豆角炒肉', type: 'dish', keys: ['豆角', '猪肉'], buy: [] },
  { name: '香菇青菜', type: 'dish', keys: ['香菇', '青菜'], buy: [] },
  { name: '土豆炖牛肉', type: 'dish', keys: ['土豆', '牛肉'], buy: ['胡萝卜'] },
  { name: '酸辣肥牛', type: 'dish', keys: ['牛肉'], buy: ['金针菇', '酸汤料'] },
  { name: '洋葱炒牛肉', type: 'dish', keys: ['洋葱', '牛肉'], buy: [] },
  { name: '番茄肥牛', type: 'dish', keys: ['番茄', '牛肉'], buy: ['金针菇'] },
  { name: '孜然牛肉', type: 'dish', keys: ['牛肉'], buy: ['洋葱'] },
  { name: '青椒肉丝', type: 'dish', keys: ['青椒', '猪肉'], buy: [] },
  { name: '回锅肉', type: 'dish', keys: ['猪肉'], buy: ['青椒', '蒜苗'] },
  { name: '鱼香肉丝', type: 'dish', keys: ['猪肉'], buy: ['木耳', '胡萝卜'] },
  { name: '糖醋里脊', type: 'dish', keys: ['猪肉'], buy: ['番茄酱'] },
  { name: '可乐鸡翅', type: 'dish', keys: ['鸡肉'], buy: ['可乐'] },
  { name: '黄焖鸡', type: 'dish', keys: ['鸡肉'], buy: ['香菇', '青椒'] },
  { name: '宫保鸡丁', type: 'dish', keys: ['鸡肉'], buy: ['黄瓜', '花生'] },
  { name: '土豆烧鸡', type: 'dish', keys: ['鸡肉', '土豆'], buy: [] },
  { name: '清蒸鱼', type: 'dish', keys: ['鱼'], buy: ['葱', '姜'] },
  { name: '红烧鱼块', type: 'dish', keys: ['鱼'], buy: ['葱', '姜'] },
  { name: '番茄鱼片', type: 'dish', keys: ['鱼', '番茄'], buy: [] },
  { name: '酸菜鱼', type: 'dish', keys: ['鱼'], buy: ['酸菜'] },
  { name: '白灼虾', type: 'dish', keys: ['虾'], buy: ['姜'] },
  { name: '油焖大虾', type: 'dish', keys: ['虾'], buy: ['葱', '姜'] },
  { name: '虾仁滑蛋', type: 'dish', keys: ['虾', '鸡蛋'], buy: [] },
  { name: '西兰花炒虾仁', type: 'dish', keys: ['西兰花', '虾'], buy: [] },
  { name: '清炒豆芽', type: 'dish', keys: ['豆芽'], buy: ['葱'] },
  { name: '火腿肠炒蛋', type: 'dish', keys: ['火腿肠', '鸡蛋'], buy: [] },
  { name: '豆腐煎蛋', type: 'dish', keys: ['豆腐', '鸡蛋'], buy: [] },
  { name: '麻婆豆腐', type: 'dish', keys: ['豆腐'], buy: ['肉末'] },
  { name: '家常豆腐', type: 'dish', keys: ['豆腐'], buy: ['青椒'] },
  { name: '韭菜炒蛋', type: 'dish', keys: ['韭菜', '鸡蛋'], buy: [] },
  { name: '洋葱炒蛋', type: 'dish', keys: ['洋葱', '鸡蛋'], buy: [] },
  { name: '香菇滑蛋', type: 'dish', keys: ['香菇', '鸡蛋'], buy: [] },
  { name: '玉米炒虾仁', type: 'dish', keys: ['玉米', '虾'], buy: [] },
  { name: '胡萝卜炒肉片', type: 'dish', keys: ['胡萝卜', '猪肉'], buy: [] },
  { name: '鱼香茄子', type: 'dish', keys: ['茄子'], buy: ['肉末'] },
  { name: '蚝油牛肉', type: 'dish', keys: ['牛肉'], buy: ['蚝油', '青椒'] },
  { name: '番茄土豆牛腩', type: 'dish', keys: ['番茄', '土豆', '牛肉'], buy: [] },
  { name: '水煮肉片', type: 'dish', keys: ['猪肉'], buy: ['豆芽', '青菜'] },
  { name: '蒜蓉粉丝虾', type: 'dish', keys: ['虾'], buy: ['粉丝', '蒜'] },
  { name: '椒盐虾', type: 'dish', keys: ['虾'], buy: ['椒盐'] },
  { name: '清炒虾仁黄瓜', type: 'dish', keys: ['虾', '黄瓜'], buy: [] },
  { name: '干锅花菜', type: 'dish', keys: ['花菜'], buy: ['五花肉'] },
  { name: '木须肉', type: 'dish', keys: ['猪肉', '鸡蛋'], buy: ['木耳', '黄瓜'] },
  { name: '肉末豆腐', type: 'dish', keys: ['豆腐', '猪肉'], buy: [] },
  { name: '香煎豆腐', type: 'dish', keys: ['豆腐'], buy: ['葱'] },
  { name: '番茄土豆片', type: 'dish', keys: ['番茄', '土豆'], buy: [] },
  { name: '青椒土豆片', type: 'dish', keys: ['青椒', '土豆'], buy: [] },
  { name: '鸡蛋炒豆芽', type: 'dish', keys: ['豆芽', '鸡蛋'], buy: [] },
  { name: '芹菜炒牛肉', type: 'dish', keys: ['牛肉'], buy: ['芹菜'] },
  { name: '葱爆羊肉', type: 'dish', keys: ['羊肉'], buy: ['大葱'] },
  { name: '红烧排骨', type: 'dish', keys: ['猪肉'], buy: ['土豆'] },
  { name: '香菇炖鸡', type: 'dish', keys: ['鸡肉', '香菇'], buy: [] },
  { name: '咖喱鸡块', type: 'dish', keys: ['鸡肉', '土豆'], buy: ['咖喱'] },
  { name: '口蘑炒鸡胸', type: 'dish', keys: ['鸡肉', '香菇'], buy: [] },
  { name: '清蒸蛋羹', type: 'dish', keys: ['鸡蛋'], buy: [] },
  { name: '虎皮青椒', type: 'dish', keys: ['青椒'], buy: ['蒜'] },
  { name: '蒜香南瓜', type: 'dish', keys: ['南瓜'], buy: ['蒜'] },
  { name: '清炒藕片', type: 'dish', keys: ['莲藕'], buy: ['青椒'] },
  { name: '家常炒时蔬', type: 'dish', keys: ['青菜'], buy: ['鸡蛋'] },
  { name: '番茄豆腐汤', type: 'soup', keys: ['番茄', '豆腐'], buy: [] },
  { name: '青菜豆腐汤', type: 'soup', keys: ['青菜', '豆腐'], buy: [] },
  { name: '紫菜蛋花汤', type: 'soup', keys: ['鸡蛋'], buy: ['紫菜'] },
  { name: '冬瓜虾仁汤', type: 'soup', keys: ['冬瓜', '虾'], buy: [] },
  { name: '菌菇鸡蛋汤', type: 'soup', keys: ['香菇', '鸡蛋'], buy: [] },
  { name: '萝卜牛肉汤', type: 'soup', keys: ['萝卜', '牛肉'], buy: [] },
  { name: '番茄牛肉汤', type: 'soup', keys: ['番茄', '牛肉'], buy: [] },
  { name: '鱼片豆腐汤', type: 'soup', keys: ['鱼', '豆腐'], buy: ['姜'] },
  { name: '虾仁豆腐汤', type: 'soup', keys: ['虾', '豆腐'], buy: [] },
  { name: '玉米排骨汤', type: 'soup', keys: ['玉米', '猪肉'], buy: [] },
  { name: '冬瓜丸子汤', type: 'soup', keys: ['冬瓜', '猪肉'], buy: [] },
  { name: '黄瓜蛋花汤', type: 'soup', keys: ['黄瓜', '鸡蛋'], buy: [] },
  { name: '海带豆腐汤', type: 'soup', keys: ['豆腐'], buy: ['海带'] }
]

const takeaways = [
  ['螺蛳粉', '炸蛋', '冰豆浆'],
  ['肠粉', '艇仔粥', '青菜'],
  ['麻辣烫', '酸梅汤', '煎蛋'],
  ['煲仔饭', '例汤', '油菜'],
  ['云吞面', '白灼青菜', '柠檬茶'],
  ['黄焖鸡米饭', '番茄蛋汤', '凉拌黄瓜']
]

function mealLabel(meal) {
  if (meal.soups > 0) return `${meal.dishes}菜${meal.soups}汤`
  return `${meal.dishes}菜`
}

function menuSizeClass(items) {
  if (items.length >= 5) return 'menu-large'
  if (items.length >= 4) return 'menu-medium'
  return 'menu-small'
}

function hasFood(names, key) {
  return names.some((name) => {
    if (name.includes(key) || key.includes(name)) return true
    if (key === '青菜' && /小白菜|白菜|青菜|菠菜|生菜|油麦菜|菜心|空心菜|上海青|娃娃菜|油菜/.test(name)) return true
    if (key === '猪肉' && /猪肉|肉片|肉丝|肉馅|五花肉|里脊|排骨/.test(name)) return true
    if (key === '牛肉' && /牛肉|肥牛|牛腩|肉片/.test(name)) return true
    if (key === '羊肉' && /羊肉|肥羊|羊卷/.test(name)) return true
    if (key === '鸡肉' && /鸡肉|鸡胸|鸡腿|鸡翅|鸡丁/.test(name)) return true
    if (key === '鱼' && /鱼|鱼片|鱼块|鲈鱼|鲫鱼|鳕鱼|三文鱼/.test(name)) return true
    if (key === '虾' && /虾|虾仁|海鲜/.test(name)) return true
    if (key === '香菇' && /蘑菇|香菇|金针菇|杏鲍菇|口蘑|平菇|蟹味菇|白玉菇/.test(name)) return true
    if (key === '青椒' && /青椒|彩椒|辣椒|尖椒|红椒|杭椒/.test(name)) return true
    if (key === '花菜' && /花菜|菜花|西兰花/.test(name)) return true
    if (key === '莲藕' && /莲藕|藕/.test(name)) return true
    if (key === '南瓜' && /南瓜|贝贝南瓜/.test(name)) return true
    if (key === '番茄' && /番茄|西红柿|圣女果/.test(name)) return true
    return false
  })
}

function fallbackMenus(sourceFoods, meal, titlePrefix, allowShopping = false) {
  const names = sourceFoods.map((food) => food.name).filter(Boolean)
  const fallbackNames = names.length ? names : ['鸡蛋', '青菜', '番茄']
  const quickDishes = [
    { name: '番茄炒蛋', type: 'dish', keys: ['番茄', '鸡蛋'], buy: [] },
    { name: '酸辣土豆丝', type: 'dish', keys: ['土豆'], buy: ['青椒'] },
    { name: '地三鲜', type: 'dish', keys: ['土豆', '茄子', '青椒'], buy: [] },
    { name: '清蒸鱼', type: 'dish', keys: ['鱼'], buy: ['葱', '姜'] },
    { name: '虾仁滑蛋', type: 'dish', keys: ['虾', '鸡蛋'], buy: [] },
    { name: '酸辣肥牛', type: 'dish', keys: ['牛肉'], buy: ['金针菇', '酸汤料'] },
    { name: '青菜豆腐汤', type: 'soup', keys: ['青菜', '豆腐'], buy: [] },
    { name: '番茄蛋花汤', type: 'soup', keys: ['番茄', '鸡蛋'], buy: [] },
    { name: '鱼片豆腐汤', type: 'soup', keys: ['鱼', '豆腐'], buy: ['姜'] }
  ]

  return [0, 1, 2].map((index) => {
    const dishes = pickMany(quickDishes.filter((item) => item.type === 'dish'), meal.dishes, index)
    const soups = pickMany(quickDishes.filter((item) => item.type === 'soup'), meal.soups, index)
    const items = [...dishes, ...soups]
    const shopping = collectShopping(items, fallbackNames, allowShopping)
    return {
      title: `${titlePrefix} ${index + 1}`,
      items,
      sizeClass: menuSizeClass(items),
      ingredientsText: collectIngredients(items),
      shoppingText: shopping.length ? shopping.join('、') : '不用买新菜',
      reason: '现有食材匹配不够完整，先给你一版保守家常搭配。'
    }
  })
}

function unique(list) {
  return [...new Set(list.filter(Boolean))]
}

function collectIngredients(items) {
  return unique(items.flatMap((item) => [...(item.keys || []), ...(item.buy || [])])).join('、') || '暂无'
}

function collectShopping(items, names, allowShopping) {
  if (!allowShopping) return []
  return unique(items.flatMap((item) => [
    ...(item.keys || []).filter((key) => !hasFood(names, key)),
    ...(item.buy || [])
  ]))
}

function notEnoughMenu(sourceFoods, meal) {
  const names = sourceFoods.map((food) => food.name).filter(Boolean)
  return [{
    title: '现有食材不够',
    items: [{ name: `暂时凑不满${mealLabel(meal)}`, type: 'dish' }],
    sizeClass: 'menu-small',
    ingredientsText: names.join('、') || '暂无',
    shoppingText: '未打开买新菜，不推荐补买',
    reason: '可以少选几道菜，或者打开“是否买入新的菜”后再生成。'
  }]
}

function pickMany(list, count, startIndex) {
  if (!count || list.length === 0) return []
  const picked = []
  for (let offset = 0; offset < count; offset += 1) {
    picked.push(list[(startIndex + offset) % list.length])
  }
  return picked
}

function scoreRecipe(recipe, names, urgentNames, allowShopping) {
  const matched = recipe.keys.filter((key) => hasFood(names, key))
  const missing = recipe.keys.filter((key) => !hasFood(names, key))
  const urgentHit = recipe.keys.filter((key) => urgentNames.some((name) => name.includes(key) || key.includes(name))).length

  if (!allowShopping && (missing.length > 0 || recipe.buy.length > 0)) return null

  return {
    ...recipe,
    missing,
    shopping: [...missing, ...recipe.buy],
    score: matched.length * 10 + urgentHit * 5 - missing.length * 3 - recipe.buy.length - (matched.length === 0 ? 8 : 0)
  }
}

function buildMenus(sourceFoods, meal, allowShopping) {
  const freshFoods = sourceFoods.map((food) => getFreshness(food)).sort((a, b) => b.urgencyScore - a.urgencyScore)
  const names = freshFoods.map((food) => food.name)
  const urgentNames = freshFoods.filter((food) => food.status !== 'fresh').map((food) => food.name)

  const scored = dishLibrary
    .map((recipe) => scoreRecipe(recipe, names, urgentNames, allowShopping))
    .filter(Boolean)
    .sort((a, b) => b.score - a.score)

  const dishes = scored.filter((item) => item.type === 'dish')
  const soups = scored.filter((item) => item.type === 'soup')
  const menus = []

  if (dishes.length < meal.dishes || soups.length < meal.soups) {
    if (!allowShopping) return notEnoughMenu(sourceFoods, meal)
    return fallbackMenus(sourceFoods, meal, allowShopping ? '补买方案' : '备选方案', allowShopping)
  }

  for (let index = 0; index < 3; index += 1) {
    const pickedDishes = pickMany(dishes, meal.dishes, index)
    const pickedSoups = pickMany(soups, meal.soups, index)
    const items = [...pickedDishes, ...pickedSoups]
    if (items.length === 0) continue

    const shopping = unique(items.flatMap((item) => item.shopping))

    menus.push({
      title: `方案 ${index + 1}`,
      items,
      sizeClass: menuSizeClass(items),
      ingredientsText: collectIngredients(items),
      shoppingText: shopping.length ? shopping.join('、') : '不用买新菜',
      reason: urgentNames.length ? `优先照顾：${urgentNames.slice(0, 2).join('、')}` : '按现有食材顺手搭配。'
    })
  }

  if (menus.length) return menus
  if (!allowShopping) return notEnoughMenu(sourceFoods, meal)
  return fallbackMenus(sourceFoods, meal, '备选方案', allowShopping)
}

Page({
  data: {
    foods: [],
    mealOptions,
    activeMealIndex: 1,
    showCustomMeal: false,
    customDishes: 4,
    customSoups: 1,
    pickedFoods: [],
    allowShopping: false,
    showPicker: false,
    resultTitle: '',
    menus: []
  },

  onShow() {
    wx.showShareMenu({
      withShareTicket: true,
      menus: ['shareAppMessage', 'shareTimeline']
    })
    this.setData({ foods: wx.getStorageSync('fridgeFoods') || [] })
  },

  onShareAppMessage() {
    return {
      title: '偶的冰箱｜按冰箱食材推荐今日菜谱',
      path: '/pages/fridge/fridge'
    }
  },

  onShareTimeline() {
    return {
      title: '偶的冰箱｜按冰箱食材推荐今日菜谱'
    }
  },

  currentMeal() {
    const meal = mealOptions[this.data.activeMealIndex]
    if (meal.custom) {
      return {
        label: mealLabel({ dishes: this.data.customDishes, soups: this.data.customSoups }),
        dishes: this.data.customDishes,
        soups: this.data.customSoups
      }
    }
    return meal
  },

  chooseMeal(event) {
    const activeMealIndex = Number(event.currentTarget.dataset.index)
    const meal = mealOptions[activeMealIndex]
    this.setData({
      activeMealIndex,
      showCustomMeal: !!meal.custom,
      menus: [],
      resultTitle: ''
    })
  },

  changeCustomDishes(event) {
    const step = Number(event.currentTarget.dataset.step)
    this.setData({
      customDishes: Math.min(8, Math.max(1, this.data.customDishes + step)),
      menus: [],
      resultTitle: ''
    })
  },

  changeCustomSoups(event) {
    const step = Number(event.currentTarget.dataset.step)
    this.setData({
      customSoups: Math.min(3, Math.max(0, this.data.customSoups + step)),
      menus: [],
      resultTitle: ''
    })
  },

  recommendFromFridge() {
    const foods = wx.getStorageSync('fridgeFoods') || []
    if (foods.length === 0) {
      this.setData({
        resultTitle: '先喂饱冰箱',
        menus: [{
          title: '还不能开菜单',
          items: [{ name: '去“我的冰箱”添加食材', type: 'dish' }],
          sizeClass: 'menu-small',
          ingredientsText: '暂无',
          shoppingText: '暂无',
          reason: '有了食材，我就能按几菜一汤帮你凑菜单。'
        }]
      })
      return
    }

    this.setData({
      showPicker: false,
      resultTitle: `${this.currentMeal().label} · 冰箱推荐`,
      menus: buildMenus(foods, this.currentMeal(), false)
    })
  },

  showIngredientPicker() {
    this.setData({ showPicker: true, menus: [], resultTitle: '' })
  },

  onPickFoods(event) {
    this.setData({ pickedFoods: event.detail.value })
  },

  toggleShopping(event) {
    this.setData({
      allowShopping: event.detail.value
    })
  },

  recommendFromPicked() {
    if (this.data.pickedFoods.length === 0) {
      wx.showToast({ title: '先选一个食材', icon: 'none' })
      return
    }

    const selected = this.data.pickedFoods
      .map((name, index) => ({ id: `picked-${index}`, name, date: new Date().toISOString().slice(0, 10) }))

    this.setData({
      resultTitle: `${this.currentMeal().label} · 点食材推荐`,
      menus: buildMenus(selected, this.currentMeal(), this.data.allowShopping)
    })
  },

  recommendTakeaway() {
    const start = Math.floor(Math.random() * takeaways.length)
    const menus = [0, 1, 2].map((offset) => {
      const items = takeaways[(start + offset) % takeaways.length].map((name) => ({ name, type: 'dish' }))
      return {
        title: `外卖签 ${offset + 1}`,
        items,
        sizeClass: menuSizeClass(items),
        ingredientsText: '不用动冰箱',
        shoppingText: '不用买菜',
        reason: '今天不想做饭也算认真生活。'
      }
    })

    this.setData({
      showPicker: false,
      resultTitle: '今日外卖推荐',
      menus
    })
  }
})
