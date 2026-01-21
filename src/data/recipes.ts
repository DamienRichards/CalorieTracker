import { Recipe, ShakeOption, FoodItem } from '@/types';

export const defaultRecipes: Recipe[] = [
  // Breakfast
  {
    id: 'scrambled-eggs',
    name: 'High Calorie Scrambled Eggs',
    category: 'breakfast',
    calories: 695,
    protein: 31,
    ingredients: [
      '2 large eggs',
      '60ml heavy cream',
      '5g butter',
      '120g grated cheese'
    ],
    instructions: 'Whisk eggs with cream. Melt butter in pan over medium heat. Pour in egg mixture, cook for 20 seconds. Add cheese, fold gently until just set. Serve with buttered toast.'
  },
  {
    id: 'protein-oatmeal',
    name: 'High Protein Oatmeal',
    category: 'breakfast',
    calories: 500,
    protein: 22,
    ingredients: [
      '40g skim milk powder',
      '60ml heavy cream',
      '80g rolled oats',
      '120ml whole milk'
    ],
    instructions: 'Combine oats and milk in a pot. Cook over medium heat for 5 minutes. Stir in milk powder and cream. Top with honey or banana if desired.'
  },
  {
    id: 'peanut-butter-toast',
    name: 'Loaded Peanut Butter Toast',
    category: 'breakfast',
    calories: 580,
    protein: 24,
    ingredients: [
      '2 slices thick white bread',
      '3 tbsp peanut butter',
      '1 banana, sliced',
      '1 tbsp honey',
      '1 tbsp chia seeds'
    ],
    instructions: 'Toast bread until golden. Spread peanut butter generously. Top with banana slices, drizzle honey, and sprinkle chia seeds.'
  },
  {
    id: 'protein-pancakes',
    name: 'Protein Pancakes Stack',
    category: 'breakfast',
    calories: 650,
    protein: 45,
    ingredients: [
      '1 cup pancake mix',
      '1 scoop protein powder',
      '1 egg',
      '1 cup whole milk',
      '2 tbsp maple syrup',
      '1 tbsp butter'
    ],
    instructions: 'Mix pancake mix, protein powder, egg, and milk. Cook on medium heat until bubbles form. Flip and cook until golden. Stack and top with butter and syrup.'
  },
  // Shakes
  {
    id: 'vanilla-frappe',
    name: 'Vanilla Cream Frappe',
    category: 'shake',
    calories: 320,
    protein: 28,
    ingredients: [
      '1 scoop vanilla protein powder',
      '1 cup cooled black coffee',
      '200ml skim milk',
      '5 ice cubes'
    ],
    instructions: 'Blend all ingredients until smooth and frothy. Perfect pre or post workout.'
  },
  {
    id: 'oatmeal-cookie-shake',
    name: 'Oatmeal Cookie Shake',
    category: 'shake',
    calories: 480,
    protein: 35,
    ingredients: [
      '1 scoop vanilla protein powder',
      '1/4 cup rolled oats',
      '1 tbsp almond butter',
      '1 cup whole milk',
      '1/2 banana',
      'Pinch of cinnamon'
    ],
    instructions: 'Blend all ingredients until oats are fully incorporated. Tastes like an oatmeal cookie!'
  },
  {
    id: 'chocolate-banana-shake',
    name: 'Chocolate Banana Mass Gainer',
    category: 'shake',
    calories: 650,
    protein: 42,
    ingredients: [
      '2 scoops chocolate protein',
      '1 large banana',
      '2 tbsp peanut butter',
      '300ml whole milk',
      '1 tbsp honey'
    ],
    instructions: 'Blend all ingredients until smooth. Add ice for a thicker shake. Great post-workout recovery drink.'
  },
  {
    id: 'berry-protein-smoothie',
    name: 'Berry Blast Smoothie',
    category: 'shake',
    calories: 380,
    protein: 30,
    ingredients: [
      '1 scoop vanilla protein',
      '1 cup mixed berries',
      '1 cup Greek yogurt',
      '150ml almond milk',
      '1 tbsp honey'
    ],
    instructions: 'Blend berries, yogurt, and milk first. Add protein powder and blend until smooth.'
  },
  // Lunch
  {
    id: 'meal-prep-patties',
    name: 'Meal-Prep Chicken Patties',
    category: 'lunch',
    calories: 420,
    protein: 47,
    ingredients: [
      '500g ground chicken',
      '1 tsp garlic powder',
      '1 tsp smoked paprika',
      '1/2 tsp chili powder',
      'Salt and pepper to taste'
    ],
    instructions: 'Mix all ingredients. Form into 4 patties. Grill or pan-fry for 5-6 minutes per side. Great for meal prep - stores 4 days in fridge.'
  },
  {
    id: 'crispy-baon-burger',
    name: 'Crispy Baon Burger',
    category: 'lunch',
    calories: 650,
    protein: 42,
    ingredients: [
      '2 crumbed chicken fillets',
      '2 burger buns',
      'Lettuce and tomato',
      'Mayo and hot sauce',
      '2 slices cheese'
    ],
    instructions: 'Air fry or oven bake crumbed fillets until golden (180°C for 15 mins). Toast buns, layer with cheese, chicken, lettuce, tomato, and sauces.'
  },
  {
    id: 'tuna-pasta-salad',
    name: 'High Protein Tuna Pasta',
    category: 'lunch',
    calories: 520,
    protein: 38,
    ingredients: [
      '150g pasta',
      '1 can tuna in oil',
      '2 tbsp mayo',
      '1/4 cup corn',
      'Salt, pepper, lemon juice'
    ],
    instructions: 'Cook pasta al dente, drain and cool. Mix tuna, mayo, corn, and seasonings. Toss with pasta. Serve cold or at room temperature.'
  },
  {
    id: 'chicken-wrap',
    name: 'Loaded Chicken Wrap',
    category: 'lunch',
    calories: 580,
    protein: 45,
    ingredients: [
      '150g grilled chicken breast',
      '1 large tortilla wrap',
      '50g cheese',
      'Lettuce, tomato, onion',
      '2 tbsp ranch dressing'
    ],
    instructions: 'Slice grilled chicken. Layer all ingredients on tortilla. Roll tightly and slice in half. Can be grilled for a crispy finish.'
  },
  // Dinner
  {
    id: 'beef-rice-bowl',
    name: 'Beef & Rice Power Bowl',
    category: 'dinner',
    calories: 720,
    protein: 52,
    ingredients: [
      '200g ground beef',
      '1 cup cooked rice',
      '1/2 cup mixed vegetables',
      '2 tbsp teriyaki sauce',
      '1 fried egg'
    ],
    instructions: 'Brown beef with garlic. Add vegetables and teriyaki sauce. Serve over rice and top with a fried egg.'
  },
  {
    id: 'creamy-chicken-pasta',
    name: 'Creamy Chicken Alfredo',
    category: 'dinner',
    calories: 850,
    protein: 55,
    ingredients: [
      '200g chicken breast',
      '150g fettuccine pasta',
      '1/2 cup heavy cream',
      '50g parmesan cheese',
      'Garlic, butter, herbs'
    ],
    instructions: 'Cook pasta. Slice and pan-fry chicken. Make sauce with butter, garlic, cream, and parmesan. Toss everything together.'
  },
  {
    id: 'steak-potatoes',
    name: 'Steak & Loaded Potatoes',
    category: 'dinner',
    calories: 920,
    protein: 58,
    ingredients: [
      '250g sirloin steak',
      '2 medium potatoes',
      '50g sour cream',
      '50g cheese',
      'Butter, chives, bacon bits'
    ],
    instructions: 'Bake potatoes until soft. Grill steak to preference. Load potatoes with butter, sour cream, cheese, bacon, and chives.'
  },
  {
    id: 'salmon-rice',
    name: 'Teriyaki Salmon Bowl',
    category: 'dinner',
    calories: 680,
    protein: 48,
    ingredients: [
      '180g salmon fillet',
      '1 cup sushi rice',
      '1/2 avocado',
      '3 tbsp teriyaki sauce',
      'Sesame seeds, green onions'
    ],
    instructions: 'Cook rice. Pan-sear salmon with teriyaki glaze. Serve over rice with sliced avocado. Garnish with sesame seeds and green onions.'
  },
  // Snacks
  {
    id: 'greek-yogurt-parfait',
    name: 'Greek Yogurt Parfait',
    category: 'snack',
    calories: 350,
    protein: 25,
    ingredients: [
      '200g Greek yogurt',
      '1/4 cup granola',
      '1/2 cup mixed berries',
      '1 tbsp honey',
      '1 tbsp almonds'
    ],
    instructions: 'Layer yogurt, granola, and berries in a glass. Drizzle with honey and top with almonds.'
  },
  {
    id: 'protein-balls',
    name: 'No-Bake Protein Balls',
    category: 'snack',
    calories: 180,
    protein: 12,
    ingredients: [
      '1 cup oats',
      '1/2 cup peanut butter',
      '1 scoop protein powder',
      '2 tbsp honey',
      '1/4 cup chocolate chips'
    ],
    instructions: 'Mix all ingredients. Roll into 10 balls. Refrigerate for 30 minutes. Store in fridge for up to a week.'
  },
  {
    id: 'cheese-crackers',
    name: 'Cheese & Crackers Plate',
    category: 'snack',
    calories: 320,
    protein: 18,
    ingredients: [
      '80g cheddar cheese',
      '6 whole grain crackers',
      '50g deli turkey',
      '1/4 cup almonds'
    ],
    instructions: 'Arrange cheese, crackers, turkey, and almonds on a plate. Easy high-protein snack!'
  }
];

export const foodItems: FoodItem[] = [
  // Proteins
  { id: 'chicken-breast', name: 'Chicken Breast', category: 'protein', calories: 165, protein: 31, servingSize: '100g', emoji: '🍗' },
  { id: 'ground-beef', name: 'Ground Beef', category: 'protein', calories: 250, protein: 26, servingSize: '100g', emoji: '🥩' },
  { id: 'salmon', name: 'Salmon Fillet', category: 'protein', calories: 208, protein: 25, servingSize: '100g', emoji: '🐟' },
  { id: 'tuna', name: 'Canned Tuna', category: 'protein', calories: 130, protein: 28, servingSize: '1 can', emoji: '🐠' },
  { id: 'eggs', name: 'Eggs (2)', category: 'protein', calories: 156, protein: 12, servingSize: '2 eggs', emoji: '🥚' },
  { id: 'turkey-breast', name: 'Turkey Breast', category: 'protein', calories: 135, protein: 30, servingSize: '100g', emoji: '🦃' },
  { id: 'pork-chop', name: 'Pork Chop', category: 'protein', calories: 231, protein: 27, servingSize: '100g', emoji: '🥓' },
  { id: 'shrimp', name: 'Shrimp', category: 'protein', calories: 99, protein: 24, servingSize: '100g', emoji: '🦐' },
  
  // Carbs
  { id: 'white-rice', name: 'White Rice', category: 'carbs', calories: 206, protein: 4, servingSize: '1 cup cooked', emoji: '🍚' },
  { id: 'pasta', name: 'Pasta', category: 'carbs', calories: 220, protein: 8, servingSize: '1 cup cooked', emoji: '🍝' },
  { id: 'bread', name: 'Bread (2 slices)', category: 'carbs', calories: 160, protein: 6, servingSize: '2 slices', emoji: '🍞' },
  { id: 'potatoes', name: 'Potatoes', category: 'carbs', calories: 161, protein: 4, servingSize: '1 medium', emoji: '🥔' },
  { id: 'oatmeal', name: 'Oatmeal', category: 'carbs', calories: 150, protein: 5, servingSize: '1 cup cooked', emoji: '🥣' },
  { id: 'sweet-potato', name: 'Sweet Potato', category: 'carbs', calories: 103, protein: 2, servingSize: '1 medium', emoji: '🍠' },
  
  // Dairy
  { id: 'whole-milk', name: 'Whole Milk', category: 'dairy', calories: 150, protein: 8, servingSize: '1 cup', emoji: '🥛' },
  { id: 'greek-yogurt', name: 'Greek Yogurt', category: 'dairy', calories: 130, protein: 17, servingSize: '170g', emoji: '🥛' },
  { id: 'cheese', name: 'Cheddar Cheese', category: 'dairy', calories: 113, protein: 7, servingSize: '28g', emoji: '🧀' },
  { id: 'cottage-cheese', name: 'Cottage Cheese', category: 'dairy', calories: 110, protein: 14, servingSize: '1/2 cup', emoji: '🧀' },
  
  // Quick Meals
  { id: 'mac-cheese', name: 'Mac & Cheese', category: 'meal', calories: 350, protein: 12, servingSize: '1 cup', emoji: '🧀' },
  { id: 'pb-sandwich', name: 'PB&J Sandwich', category: 'meal', calories: 380, protein: 14, servingSize: '1 sandwich', emoji: '🥪' },
  { id: 'ramen', name: 'Instant Ramen + Egg', category: 'meal', calories: 450, protein: 15, servingSize: '1 packet', emoji: '🍜' },
  { id: 'pizza-slice', name: 'Pizza Slice', category: 'meal', calories: 285, protein: 12, servingSize: '1 slice', emoji: '🍕' },
  { id: 'burrito', name: 'Chicken Burrito', category: 'meal', calories: 550, protein: 32, servingSize: '1 burrito', emoji: '🌯' },
  
  // Snacks
  { id: 'protein-bar', name: 'Protein Bar', category: 'snack', calories: 220, protein: 20, servingSize: '1 bar', emoji: '🍫' },
  { id: 'almonds', name: 'Almonds', category: 'snack', calories: 170, protein: 6, servingSize: '28g', emoji: '🥜' },
  { id: 'banana', name: 'Banana', category: 'snack', calories: 105, protein: 1, servingSize: '1 medium', emoji: '🍌' },
  { id: 'apple-pb', name: 'Apple + Peanut Butter', category: 'snack', calories: 280, protein: 8, servingSize: '1 apple + 2 tbsp', emoji: '🍎' },
  { id: 'trail-mix', name: 'Trail Mix', category: 'snack', calories: 300, protein: 10, servingSize: '1/4 cup', emoji: '🥜' },
];

export const shakeOptions: ShakeOption[] = [
  {
    id: 'small-water',
    name: 'Small Shake (Water)',
    shortName: 'Small\nWater',
    calories: 120,
    protein: 25,
    icon: '💧'
  },
  {
    id: 'small-milk',
    name: 'Small Shake (Milk)',
    shortName: 'Small\nMilk',
    calories: 270,
    protein: 33,
    icon: '🥛'
  },
  {
    id: 'big-water',
    name: 'Big Shake (Water)',
    shortName: 'Big\nWater',
    calories: 240,
    protein: 50,
    icon: '💧💧'
  },
  {
    id: 'big-milk',
    name: 'Big Shake (Milk)',
    shortName: 'Big\nMilk',
    calories: 500,
    protein: 66,
    icon: '🥛🥛'
  }
];

export const biltongSnack = {
  id: 'biltong',
  name: 'Biltong (50g)',
  calories: 130,
  protein: 28
};
