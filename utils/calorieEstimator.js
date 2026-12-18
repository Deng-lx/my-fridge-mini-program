const kcalPer100g = {
  牛肉: 125,
  牛腩: 180,
  肥牛: 250,
  猪肉: 395,
  五花肉: 508,
  排骨: 278,
  猪排: 270,
  瘦肉: 143,
  鸡肉: 167,
  鸡胸肉: 133,
  鸡腿: 181,
  鱼: 110,
  虾: 93,
  鸡蛋: 144,
  豆腐: 84,
  土豆: 81,
  红薯: 86,
  米饭: 116,
  面条: 110,
  番茄: 15,
  小白菜: 17,
  青菜: 18,
  生菜: 16,
  黄瓜: 16,
  茄子: 23,
  豆角: 34,
  胡萝卜: 39,
  洋葱: 40,
  青椒: 22,
  西兰花: 36,
  玉米: 112,
  蘑菇: 24,
  香菇: 26,
  金针菇: 32,
  白萝卜: 16,
  冬瓜: 10,
  南瓜: 23,
  火腿肠: 212
}

const assumedGrams = {
  个: 120,
  颗: 80,
  只: 80,
  条: 150,
  块: 100,
  包: 250,
  袋: 250,
  盒: 300,
  瓶: 250
}

const dishPresets = [
  { keys: ['沙拉', '凉拌'], kcal: 180 },
  { keys: ['清蒸鱼', '蒸鱼'], kcal: 260 },
  { keys: ['虾仁滑蛋', '虾仁炒蛋'], kcal: 360 },
  { keys: ['含虾', '虾'], kcal: 320 },
  { keys: ['番茄鸡蛋', '番茄炒蛋'], kcal: 330 },
  { keys: ['酸辣肥牛', '肥牛'], kcal: 520 },
  { keys: ['土豆炖牛腩', '土豆牛腩', '牛腩'], kcal: 680 },
  { keys: ['排骨', '红烧排骨', '糖醋排骨'], kcal: 680 },
  { keys: ['红烧肉'], kcal: 760 },
  { keys: ['青椒肉丝'], kcal: 420 },
  { keys: ['地三鲜'], kcal: 520 },
  { keys: ['土豆丝'], kcal: 260 },
  { keys: ['炒青菜', '小白菜', '青菜'], kcal: 160 },
  { keys: ['豆腐汤', '蛋花汤', '汤'], kcal: 130 },
  { keys: ['米饭'], kcal: 230 },
  { keys: ['面', '粉'], kcal: 520 }
]

function parseAmount(text) {
  const raw = String(text || '').trim()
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
  if (assumedGrams[unit]) {
    value *= assumedGrams[unit]
    unit = 'g'
  }
  return unit === 'g' ? value : null
}

function foodCalories(food) {
  const name = food.name || ''
  const grams = parseAmount(food.amount)
  if (!grams) return 0
  const matched = Object.keys(kcalPer100g).find((key) => name.includes(key) || key.includes(name))
  if (!matched) return 0
  return grams * kcalPer100g[matched] / 100
}

function presetCalories(dish) {
  const matched = dishPresets.find((preset) => preset.keys.some((key) => dish.includes(key)))
  return matched ? matched.kcal : 450
}

function cookingAdjust(dish) {
  if (dish.includes('炸') || dish.includes('煎')) return 120
  if (dish.includes('红烧') || dish.includes('干锅')) return 90
  if (dish.includes('炒')) return 70
  if (dish.includes('清蒸') || dish.includes('凉拌') || dish.includes('沙拉')) return 25
  if (dish.includes('汤')) return 20
  return 50
}

function estimateRecordCalories(record) {
  const usedFoods = record.usedFoods && record.usedFoods.length
    ? record.usedFoods
    : [{ name: record.food, amount: record.amount }]
  const ingredientKcal = usedFoods.reduce((sum, food) => sum + foodCalories(food), 0)
  const presetKcal = presetCalories(record.dish || '')
  const ingredientEstimate = ingredientKcal > 40
    ? ingredientKcal + cookingAdjust(record.dish || '')
    : 0
  const estimated = Math.max(ingredientEstimate, presetKcal)
  return Math.round(estimated)
}

function isWithinDays(dateText, days) {
  const time = new Date(dateText).getTime()
  if (!time) return true
  const now = new Date()
  const start = new Date(now.getFullYear(), now.getMonth(), now.getDate() - days + 1).getTime()
  return time >= start
}

module.exports = {
  estimateRecordCalories,
  isWithinDays
}
