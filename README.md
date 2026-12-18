# My Fridge | 偶的冰箱

**My Fridge** is a WeChat Mini Program designed to help people use the food they already have. It brings ingredient tracking, meal ideas, daily food records, and a weekly overview into one place.

## The idea

It is easy to forget what is in the fridge and buy more food before using what is already there. My Fridge makes the inventory visible and brings ingredients that may need attention into the meal-planning process.

## What it does

- **Track ingredients:** Add food with a quantity and date, rename the fridge, and manage the inventory.
- **Notice food that may expire:** The app uses category-based freshness rules to estimate which ingredients should be used sooner.
- **Plan a meal:** Choose a meal size and get suggestions from a built-in recipe list. Suggestions consider available ingredients and give extra weight to items that may expire soon. Users can also select specific ingredients or browse takeaway ideas.
- **Keep a food record:** Record a meal, mark ingredients used, and add newly purchased items.
- **Review the week:** See recent meal records, ingredients at possible risk of waste, and a rough calorie estimate.

## How it works

The mini program is built with JavaScript, WXML, and WXSS. Ingredient and meal records are saved in WeChat's local storage. Recipe suggestions use a rule-based scoring approach based on ingredient matches, missing ingredients, and estimated freshness. Freshness and calorie figures are estimates.

## Screenshots

| My Fridge | Today's Menu | Food Records | Weekly Overview |
|---|---|---|---|
| <img src="fridge.jpg" width="180"> | <img src="recipes.png" width="180"> | <img src="records.png" width="180"> | <img src="weekly-stats.jpg" width="180"> |

## Try it

Scan the code in WeChat to open **偶的冰箱**.

<img src="8b521e3c492306ef95422d337cf41805.jpg" width="200">
