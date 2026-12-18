function daysSince(dateText) {
  const start = new Date(`${dateText}T00:00:00`)
  return Math.max(0, Math.floor((new Date() - start) / 86400000))
}

function getFoodKind(name) {
  if (/豆芽|黄豆芽|绿豆芽|芽菜|豌豆苗|苗菜/.test(name)) return 'sprout'
  if (/牛肉|猪肉|羊肉|肉片|肉丝|肉馅|排骨|五花肉|里脊|肥牛|肥羊|培根|腊肉/.test(name)) return 'meat'
  if (/鸡肉|鸡胸|鸡腿|鸡翅|鸡排|鸭肉|鸡爪|鸡胗/.test(name)) return 'chicken'
  if (/火腿肠|火腿|香肠|腊肠|午餐肉|烤肠|热狗/.test(name)) return 'sausage'
  if (/黄瓜|青瓜|丝瓜|苦瓜/.test(name)) return 'cucumber'
  if (/茄子/.test(name)) return 'eggplant'
  if (/豆角|四季豆|豇豆|荷兰豆|扁豆|豌豆|毛豆|甜豆/.test(name)) return 'bean'
  if (/胡萝卜|红萝卜|山药|莲藕|藕/.test(name)) return 'carrot'
  if (/玉米|玉米笋/.test(name)) return 'corn'
  if (/蘑菇|香菇|金针菇|杏鲍菇|口蘑|平菇|蟹味菇|白玉菇|木耳|银耳/.test(name)) return 'mushroom'
  if (/洋葱|紫洋葱|蒜头|大蒜/.test(name)) return 'onion'
  if (/青椒|彩椒|辣椒|尖椒|红椒|杭椒|小米椒/.test(name)) return 'pepper'
  if (/西兰花|花菜|菜花|芦笋/.test(name)) return 'broccoli'
  if (/白萝卜|萝卜|冬瓜|南瓜|佛手瓜|莴笋/.test(name)) return 'radish'
  if (/鱼|鱼片|虾|虾仁|蟹|海鲜|贝|蛤蜊|鱿鱼|墨鱼|章鱼|三文鱼/.test(name)) return 'seafood'
  if (/葱|小葱|大葱|蒜苗|姜|香菜|芹菜|韭菜|蒜苔|薄荷|罗勒/.test(name)) return 'aromatic'
  if (/苹果|梨|香蕉|橙|橘|柠檬|葡萄|草莓|蓝莓|水果|桃|西瓜|哈密瓜|牛油果/.test(name)) return 'fruit'
  if (/小白菜|白菜|青菜|菠菜|生菜|油麦菜|菜心|空心菜|上海青|娃娃菜|卷心菜|包菜|油菜|茼蒿|苋菜|西葫芦/.test(name)) return 'leaf'
  if (/番茄|西红柿|圣女果/.test(name)) return 'tomato'
  if (/鸡蛋|鸭蛋|蛋/.test(name)) return 'egg'
  if (/牛奶|酸奶|奶|饮料|豆浆/.test(name)) return 'milk'
  if (/豆腐|豆干|千张/.test(name)) return 'tofu'
  if (/土豆|马铃薯|红薯|紫薯/.test(name)) return 'potato'
  return 'packet'
}

const freshnessRules = {
  meat: { warningDays: 1, dangerDays: 2, label: '肉类' },
  chicken: { warningDays: 1, dangerDays: 2, label: '禽肉' },
  seafood: { warningDays: 1, dangerDays: 2, label: '海鲜' },
  leaf: { warningDays: 2, dangerDays: 3, label: '叶菜' },
  sprout: { warningDays: 2, dangerDays: 3, label: '芽菜' },
  tofu: { warningDays: 2, dangerDays: 3, label: '豆制品' },
  mushroom: { warningDays: 3, dangerDays: 4, label: '菌菇' },
  tomato: { warningDays: 3, dangerDays: 5, label: '番茄' },
  cucumber: { warningDays: 3, dangerDays: 5, label: '瓜类' },
  eggplant: { warningDays: 3, dangerDays: 5, label: '茄果' },
  bean: { warningDays: 3, dangerDays: 5, label: '豆类蔬菜' },
  pepper: { warningDays: 3, dangerDays: 5, label: '椒类' },
  broccoli: { warningDays: 3, dangerDays: 5, label: '花菜类' },
  aromatic: { warningDays: 3, dangerDays: 5, label: '香辛菜' },
  fruit: { warningDays: 4, dangerDays: 7, label: '水果' },
  milk: { warningDays: 4, dangerDays: 7, label: '奶/饮品' },
  sausage: { warningDays: 5, dangerDays: 8, label: '加工肉' },
  carrot: { warningDays: 7, dangerDays: 10, label: '根茎类' },
  corn: { warningDays: 5, dangerDays: 8, label: '玉米' },
  onion: { warningDays: 7, dangerDays: 10, label: '葱蒜类' },
  radish: { warningDays: 7, dangerDays: 10, label: '耐放蔬菜' },
  potato: { warningDays: 10, dangerDays: 14, label: '薯类' },
  egg: { warningDays: 14, dangerDays: 21, label: '蛋类' },
  packet: { warningDays: 3, dangerDays: 5, label: '食材' }
}

function getFreshness(food) {
  const kind = getFoodKind(food.name || '')
  const rule = freshnessRules[kind] || freshnessRules.packet
  const days = daysSince(food.date)
  let status = 'fresh'
  if (days >= rule.dangerDays) status = 'danger'
  else if (days >= rule.warningDays) status = 'warning'

  return {
    ...food,
    kind,
    days,
    status,
    freshLabel: rule.label,
    warningDays: rule.warningDays,
    dangerDays: rule.dangerDays,
    remainingDays: Math.max(0, rule.dangerDays - days),
    urgencyScore: days / rule.dangerDays
  }
}

module.exports = {
  daysSince,
  getFoodKind,
  getFreshness,
  freshnessRules
}
