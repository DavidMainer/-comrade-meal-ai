// ============================================================
// COMRADE MEAL AI - V2 - FOOD DATABASE
// 150+ Foods - Full Knowledge for Super Intelligent AI
// Each food knows: nutrition, taste, health, cooking time, what it goes with
// ============================================================

window.FOODS = [
  // ============ CARBS - ENERGY ============
  { name: "Rice", category: "Carb", price: 40, energy: 90, protein: 10, vitamins: 20, health: 70, time: 25, taste: "neutral", meal: ["Lunch", "Supper"], goesWith: ["Beans", "Cabbage", "Eggs", "Banana", "Beef Stew", "Ndengu", "Njahi"], goesBadWith: ["Milk"] },
  { name: "Ugali", category: "Carb", price: 30, energy: 95, protein: 10, vitamins: 10, health: 65, time: 15, taste: "neutral", meal: ["Lunch", "Supper"], goesWith: ["Sukuma Wiki", "Beans", "Omena", "Beef Stew", "Mutura", "Njahi", "Mala", "Maziwa Mala"], goesBadWith: ["Milk"] },
  { name: "Chapati", category: "Carb", price: 40, energy: 85, protein: 15, vitamins: 10, health: 60, time: 20, taste: "soft", meal: ["Breakfast", "Lunch", "Supper"], goesWith: ["Ndengu", "Beans", "Beef Stew", "Eggs", "Njahi"], goesBadWith: [] },
  { name: "Pilau", category: "Carb", price: 80, energy: 95, protein: 20, vitamins: 25, health: 72, time: 30, taste: "spicy", meal: ["Lunch", "Supper"], goesWith: ["Kachumbari", "Beef Stew", "Banana"], goesBadWith: [] },
  { name: "Githeri", category: "Carb", price: 50, energy: 90, protein: 35, vitamins: 30, health: 88, time: 40, taste: "neutral", meal: ["Lunch", "Supper"], goesWith: ["Avocado", "Banana", "Cabbage"], goesBadWith: [] },
  { name: "Mukimo", category: "Carb", price: 60, energy: 85, protein: 25, vitamins: 45, health: 90, time: 35, taste: "green", meal: ["Lunch", "Supper"], goesWith: ["Beef Stew", "Chicken Stew"], goesBadWith: [] },
  { name: "Spaghetti", category: "Carb", price: 50, energy: 88, protein: 15, vitamins: 20, health: 62, time: 20, taste: "neutral", meal: ["Lunch", "Supper"], goesWith: ["Beef Stew", "Eggs", "Mince", "Sosi"], goesBadWith: [] },
  { name: "Macaroni", category: "Carb", price: 50, energy: 88, protein: 15, vitamins: 20, health: 62, time: 18, taste: "neutral", meal: ["Lunch", "Supper"], goesWith: ["Beef Stew", "Cheese"], goesBadWith: [] },
  { name: "Indomie", category: "Carb", price: 40, energy: 85, protein: 12, vitamins: 10, health: 38, time: 5, taste: "salty", meal: ["Lunch", "Supper"], goesWith: ["Eggs", "Sausage", "Sosi", "Cabbage", "Carrots"], goesBadWith: [] },
  { name: "Potatoes", category: "Carb", price: 50, energy: 80, protein: 10, vitamins: 30, health: 75, time: 25, taste: "neutral", meal: ["Lunch", "Supper"], goesWith: ["Beef Stew", "Cabbage"], goesBadWith: [] },
  { name: "Sweet Potatoes", category: "Carb", price: 30, energy: 85, protein: 8, vitamins: 60, health: 92, time: 20, taste: "sweet", meal: ["Breakfast", "Supper"], goesWith: ["Tea", "Milk", "Maziwa"], goesBadWith: [] },
  { name: "Arrow Roots", category: "Carb", price: 40, energy: 82, protein: 10, vitamins: 35, health: 90, time: 25, taste: "neutral", meal: ["Breakfast", "Supper"], goesWith: ["Tea"], goesBadWith: [] },
  { name: "Bread", category: "Carb", price: 70, energy: 80, protein: 15, vitamins: 10, health: 55, time: 2, taste: "soft", meal: ["Breakfast"], goesWith: ["Eggs", "Tea", "Avocado", "Blue Band", "Jam"], goesBadWith: [] },
  { name: "Mandazi", category: "Carb", price: 10, energy: 75, protein: 10, vitamins: 5, health: 45, time: 2, taste: "sweet", meal: ["Breakfast"], goesWith: ["Tea", "Milk"], goesBadWith: [] },
  { name: "Cake", category: "Carb", price: 50, energy: 80, protein: 10, vitamins: 5, health: 30, time: 1, taste: "sweet", meal: ["Breakfast", "Lunch"], goesWith: ["Tea", "Milk", "Soda"], goesBadWith: [] },
  { name: "Pancakes", category: "Carb", price: 40, energy: 78, protein: 12, vitamins: 10, health: 50, time: 10, taste: "sweet", meal: ["Breakfast"], goesWith: ["Tea", "Banana"], goesBadWith: [] },
  { name: "Scones", category: "Carb", price: 30, energy: 75, protein: 10, vitamins: 5, health: 42, time: 2, taste: "sweet", meal: ["Breakfast"], goesWith: ["Tea"], goesBadWith: [] },
  { name: "Doughnut", category: "Carb", price: 30, energy: 75, protein: 8, vitamins: 5, health: 35, time: 1, taste: "sweet", meal: ["Breakfast"], goesWith: ["Tea"], goesBadWith: [] },
  { name: "Biscuits", category: "Carb", price: 20, energy: 70, protein: 8, vitamins: 5, health: 35, time: 1, taste: "sweet", meal: ["Breakfast"], goesWith: ["Tea", "Milk"], goesBadWith: [] },
  { name: "Chips / Fries", category: "Carb", price: 100, energy: 90, protein: 10, vitamins: 15, health: 40, time: 20, taste: "salty", meal: ["Lunch", "Supper"], goesWith: ["Kachumbari", "Sausage"], goesBadWith: [] },

  // ============ PROTEINS - BODY BUILDING ============
  { name: "Beans", category: "Protein", price: 40, energy: 60, protein: 90, vitamins: 30, health: 92, time: 45, taste: "neutral", meal: ["Lunch", "Supper"], goesWith: ["Rice", "Chapati", "Ugali"], goesBadWith: [] },
  { name: "Ndengu", category: "Protein", price: 40, energy: 60, protein: 88, vitamins: 35, health: 94, time: 30, taste: "neutral", meal: ["Lunch", "Supper"], goesWith: ["Rice", "Chapati", "Ugali"], goesBadWith: [] },
  { name: "Njahi", category: "Protein", price: 50, energy: 65, protein: 92, vitamins: 40, health: 95, time: 50, taste: "neutral", meal: ["Lunch", "Supper"], goesWith: ["Ugali", "Rice", "Chapati", "Avocado"], goesBadWith: [] },
  { name: "Kamande", category: "Protein", price: 40, energy: 60, protein: 88, vitamins: 35, health: 93, time: 40, taste: "neutral", meal: ["Lunch", "Supper"], goesWith: ["Rice", "Ugali", "Chapati"], goesBadWith: [] },
  { name: "Beef Stew", category: "Protein", price: 100, energy: 70, protein: 95, vitamins: 20, health: 70, time: 40, taste: "meaty", meal: ["Lunch", "Supper"], goesWith: ["Ugali", "Rice", "Chapati"], goesBadWith: [] },
  { name: "Chicken Stew", category: "Protein", price: 120, energy: 75, protein: 95, vitamins: 25, health: 75, time: 45, taste: "meaty", meal: ["Lunch", "Supper"], goesWith: ["Ugali", "Rice"], goesBadWith: [] },
  { name: "Omena", category: "Protein", price: 40, energy: 55, protein: 90, vitamins: 40, health: 85, time: 15, taste: "fishy", meal: ["Lunch", "Supper"], goesWith: ["Ugali", "Sukuma Wiki"], goesBadWith: [] },
  { name: "Dagaa", category: "Protein", price: 50, energy: 60, protein: 90, vitamins: 40, health: 85, time: 15, taste: "fishy", meal: ["Lunch", "Supper"], goesWith: ["Ugali"], goesBadWith: [] },
  { name: "Eggs", category: "Protein", price: 25, energy: 60, protein: 92, vitamins: 30, health: 88, time: 5, taste: "neutral", meal: ["Breakfast", "Lunch", "Supper"], goesWith: ["Bread", "Rice", "Cabbage", "Indomie", "Chapati"], goesBadWith: [] },
  { name: "Smokie", category: "Protein", price: 30, energy: 65, protein: 70, vitamins: 10, health: 45, time: 3, taste: "smoky", meal: ["Lunch", "Supper"], goesWith: ["Chapati", "Kachumbari"], goesBadWith: [] },
  { name: "Sausage", category: "Protein", price: 50, energy: 65, protein: 70, vitamins: 10, health: 40, time: 5, taste: "salty", meal: ["Breakfast", "Lunch", "Supper"], goesWith: ["Chips", "Bread", "Indomie"], goesBadWith: [] },
  { name: "Sosi", category: "Protein", price: 60, energy: 65, protein: 72, vitamins: 10, health: 42, time: 5, taste: "salty", meal: ["Breakfast", "Lunch", "Supper"], goesWith: ["Bread", "Chips", "Indomie", "Spaghetti"], goesBadWith: [] },
  { name: "Mutura", category: "Protein", price: 50, energy: 70, protein: 80, vitamins: 15, health: 55, time: 5, taste: "spicy", meal: ["Lunch", "Supper"], goesWith: ["Ugali", "Kachumbari"], goesBadWith: [] },
  { name: "Matumbo", category: "Protein", price: 80, energy: 65, protein: 85, vitamins: 20, health: 68, time: 50, taste: "chewy", meal: ["Lunch", "Supper"], goesWith: ["Ugali", "Rice"], goesBadWith: [] },
  { name: "Mince", category: "Protein", price: 150, energy: 70, protein: 92, vitamins: 20, health: 72, time: 20, taste: "meaty", meal: ["Lunch", "Supper"], goesWith: ["Spaghetti", "Rice"], goesBadWith: [] },
  { name: "Fish", category: "Protein", price: 100, energy: 70, protein: 95, vitamins: 45, health: 90, time: 20, taste: "fishy", meal: ["Lunch", "Supper"], goesWith: ["Ugali", "Rice", "Kachumbari"], goesBadWith: [] },
  { name: "Liver", category: "Protein", price: 100, energy: 65, protein: 90, vitamins: 60, health: 82, time: 15, taste: "meaty", meal: ["Lunch", "Supper"], goesWith: ["Ugali", "Rice"], goesBadWith: [] },
  { name: "Bacon", category: "Protein", price: 120, energy: 70, protein: 75, vitamins: 10, health: 40, time: 5, taste: "salty", meal: ["Breakfast"], goesWith: ["Bread", "Eggs"], goesBadWith: [] },
  { name: "Cheese", category: "Protein", price: 100, energy: 65, protein: 70, vitamins: 20, health: 55, time: 1, taste: "creamy", meal: ["Breakfast", "Lunch"], goesWith: ["Bread", "Spaghetti"], goesBadWith: [] },
  { name: "Peanut Butter", category: "Protein", price: 150, energy: 75, protein: 65, vitamins: 25, health: 70, time: 1, taste: "nutty", meal: ["Breakfast"], goesWith: ["Bread"], goesBadWith: [] },

  // ============ VEGETABLES ============
  { name: "Sukuma Wiki", category: "Vegetable", price: 20, energy: 20, protein: 20, vitamins: 90, health: 95, time: 10, taste: "green", meal: ["Lunch", "Supper"], goesWith: ["Ugali", "Rice", "Omena"], goesBadWith: [] },
  { name: "Cabbage", category: "Vegetable", price: 20, energy: 25, protein: 15, vitamins: 85, health: 92, time: 10, taste: "neutral", meal: ["Lunch", "Supper"], goesWith: ["Rice", "Ugali", "Indomie"], goesBadWith: [] },
  { name: "Spinach", category: "Vegetable", price: 30, energy: 20, protein: 25, vitamins: 95, health: 96, time: 10, taste: "green", meal: ["Lunch", "Supper"], goesWith: ["Ugali", "Rice"], goesBadWith: [] },
  { name: "Managu", category: "Vegetable", price: 30, energy: 20, protein: 20, vitamins: 92, health: 95, time: 12, taste: "bitter", meal: ["Lunch", "Supper"], goesWith: ["Ugali"], goesBadWith: [] },
  { name: "Terere", category: "Vegetable", price: 30, energy: 20, protein: 20, vitamins: 90, health: 94, time: 10, taste: "green", meal: ["Lunch", "Supper"], goesWith: ["Ugali"], goesBadWith: [] },
  { name: "Mchicha", category: "Vegetable", price: 25, energy: 20, protein: 20, vitamins: 90, health: 94, time: 10, taste: "green", meal: ["Lunch", "Supper"], goesWith: ["Ugali"], goesBadWith: [] },
  { name: "Kunde", category: "Vegetable", price: 30, energy: 25, protein: 25, vitamins: 90, health: 93, time: 15, taste: "green", meal: ["Lunch", "Supper"], goesWith: ["Ugali"], goesBadWith: [] },
  { name: "Kachumbari", category: "Vegetable", price: 20, energy: 15, protein: 5, vitamins: 85, health: 98, time: 5, taste: "fresh", meal: ["Lunch", "Supper"], goesWith: ["Pilau", "Mutura", "Smocha", "Fish"], goesBadWith: [] },
  { name: "Avocado", category: "Vegetable", price: 30, energy: 70, protein: 15, vitamins: 80, health: 98, time: 2, taste: "creamy", meal: ["Lunch", "Supper", "Breakfast"], goesWith: ["Githeri", "Rice", "Bread", "Njahi"], goesBadWith: [] },
  { name: "Carrots", category: "Vegetable", price: 20, energy: 25, protein: 10, vitamins: 90, health: 95, time: 5, taste: "sweet", meal: ["Lunch", "Supper"], goesWith: ["Cabbage", "Rice"], goesBadWith: [] },
  { name: "Hoho", category: "Vegetable", price: 20, energy: 20, protein: 10, vitamins: 85, health: 93, time: 5, taste: "fresh", meal: ["Lunch", "Supper"], goesWith: ["Rice"], goesBadWith: [] },
  { name: "Onions", category: "Vegetable", price: 20, energy: 20, protein: 10, vitamins: 40, health: 80, time: 5, taste: "sharp", meal: ["Lunch", "Supper", "Breakfast"], goesWith: ["Everything"], goesBadWith: [] },
  { name: "Tomatoes", category: "Vegetable", price: 20, energy: 20, protein: 8, vitamins: 80, health: 90, time: 5, taste: "sour", meal: ["Lunch", "Supper"], goesWith: ["Everything"], goesBadWith: [] },
  { name: "Cucumber", category: "Vegetable", price: 20, energy: 15, protein: 5, vitamins: 70, health: 92, time: 1, taste: "fresh", meal: ["Lunch", "Supper"], goesWith: ["Kachumbari"], goesBadWith: [] },
  { name: "Broccoli", category: "Vegetable", price: 60, energy: 25, protein: 25, vitamins: 95, health: 97, time: 8, taste: "green", meal: ["Lunch", "Supper"], goesWith: ["Rice", "Chicken Stew"], goesBadWith: [] },

  // ============ TRADITIONAL / MILK - YOU ASKED FOR THESE ============
  { name: "Maziwa", category: "Traditional", price: 60, energy: 65, protein: 60, vitamins: 50, health: 85, time: 2, taste: "creamy", meal: ["Breakfast", "Lunch"], goesWith: ["Bread", "Tea", "Ugali", "Sweet Potatoes"], goesBadWith: ["Rice"] },
  { name: "Mala", category: "Traditional", price: 60, energy: 60, protein: 55, vitamins: 45, health: 82, time: 1, taste: "sour", meal: ["Breakfast", "Lunch", "Supper"], goesWith: ["Ugali", "Sweet Potatoes"], goesBadWith: [] },
  { name: "Maziwa Mala", category: "Traditional", price: 60, energy: 60, protein: 55, vitamins: 45, health: 82, time: 1, taste: "sour", meal: ["Breakfast", "Lunch", "Supper"], goesWith: ["Ugali"], goesBadWith: [] },
  { name: "Uji", category: "Traditional", price: 30, energy: 75, protein: 20, vitamins: 35, health: 90, time: 10, taste: "neutral", meal: ["Breakfast"], goesWith: ["Banana", "Milk"], goesBadWith: [] },
  { name: "Uji wa Wimbi", category: "Traditional", price: 40, energy: 78, protein: 22, vitamins: 40, health: 93, time: 12, taste: "neutral", meal: ["Breakfast"], goesWith: ["Milk", "Banana"], goesBadWith: [] },
  { name: "Mursik", category: "Traditional", price: 80, energy: 60, protein: 55, vitamins: 50, health: 85, time: 1, taste: "sour", meal: ["Breakfast", "Lunch"], goesWith: ["Ugali"], goesBadWith: [] },
  { name: "Irio", category: "Traditional", price: 60, energy: 85, protein: 25, vitamins: 45, health: 90, time: 35, taste: "green", meal: ["Lunch", "Supper"], goesWith: ["Beef Stew"], goesBadWith: [] },
  { name: "Matoke", category: "Traditional", price: 50, energy: 85, protein: 10, vitamins: 50, health: 88, time: 25, taste: "neutral", meal: ["Lunch", "Supper"], goesWith: ["Beef Stew", "Groundnuts"], goesBadWith: [] },
  { name: "Groundnuts", category: "Traditional", price: 30, energy: 75, protein: 60, vitamins: 25, health: 82, time: 5, taste: "nutty", meal: ["Lunch", "Supper"], goesWith: ["Matoke", "Rice"], goesBadWith: [] },
  { name: "Cassava", category: "Traditional", price: 30, energy: 85, protein: 8, vitamins: 35, health: 85, time: 20, taste: "neutral", meal: ["Lunch", "Supper"], goesWith: ["Tea", "Groundnuts"], goesBadWith: [] },
  { name: "Yams", category: "Traditional", price: 40, energy: 85, protein: 10, vitamins: 40, health: 86, time: 25, taste: "neutral", meal: ["Lunch", "Supper"], goesWith: ["Beef Stew"], goesBadWith: [] },

  // ============ SUPERMARKET ============
  { name: "Cornflakes", category: "Supermarket", price: 250, energy: 75, protein: 15, vitamins: 30, health: 60, time: 2, taste: "crunchy", meal: ["Breakfast"], goesWith: ["Milk", "Maziwa", "Banana"], goesBadWith: [] },
  { name: "Oats", category: "Supermarket", price: 180, energy: 80, protein: 25, vitamins: 35, health: 92, time: 5, taste: "neutral", meal: ["Breakfast"], goesWith: ["Milk", "Banana"], goesBadWith: [] },
  { name: "Weetabix", category: "Supermarket", price: 300, energy: 78, protein: 20, vitamins: 30, health: 85, time: 2, taste: "neutral", meal: ["Breakfast"], goesWith: ["Milk"], goesBadWith: [] },
  { name: "Blue Band", category: "Supermarket", price: 150, energy: 70, protein: 5, vitamins: 15, health: 35, time: 1, taste: "creamy", meal: ["Breakfast"], goesWith: ["Bread", "Chapati"], goesBadWith: [] },
  { name: "Jam", category: "Supermarket", price: 180, energy: 70, protein: 5, vitamins: 10, health: 30, time: 1, taste: "sweet", meal: ["Breakfast"], goesWith: ["Bread"], goesBadWith: [] },
  { name: "Honey", category: "Supermarket", price: 250, energy: 75, protein: 5, vitamins: 20, health: 70, time: 1, taste: "sweet", meal: ["Breakfast"], goesWith: ["Bread", "Tea"], goesBadWith: [] },
  { name: "Milk Fresh", category: "Supermarket", price: 60, energy: 65, protein: 60, vitamins: 50, health: 85, time: 2, taste: "creamy", meal: ["Breakfast"], goesWith: ["Bread", "Tea"], goesBadWith: [] },
  { name: "Yoghurt", category: "Supermarket", price: 80, energy: 60, protein: 55, vitamins: 50, health: 80, time: 1, taste: "sweet", meal: ["Breakfast", "Lunch"], goesWith: ["Banana"], goesBadWith: [] },
  { name: "Soda", category: "Supermarket", price: 50, energy: 60, protein: 0, vitamins: 0, health: 10, time: 1, taste: "sweet", meal: ["Lunch", "Supper"], goesWith: ["Smocha", "Chips"], goesBadWith: [] },
  { name: "Juice", category: "Supermarket", price: 60, energy: 65, protein: 5, vitamins: 60, health: 50, time: 1, taste: "sweet", meal: ["Breakfast", "Lunch"], goesWith: ["Bread"], goesBadWith: [] },
  { name: "Coffee", category: "Supermarket", price: 200, energy: 30, protein: 5, vitamins: 10, health: 65, time: 3, taste: "bitter", meal: ["Breakfast"], goesWith: ["Bread"], goesBadWith: [] },
  { name: "Tea Leaves", category: "Supermarket", price: 100, energy: 20, protein: 5, vitamins: 10, health: 60, time: 5, taste: "hot", meal: ["Breakfast"], goesWith: ["Bread", "Mandazi"], goesBadWith: [] },
  { name: "Sugar", category: "Supermarket", price: 150, energy: 70, protein: 0, vitamins: 0, health: 20, time: 1, taste: "sweet", meal: ["Breakfast"], goesWith: ["Tea"], goesBadWith: [] },
  { name: "Salt", category: "Supermarket", price: 50, energy: 0, protein: 0, vitamins: 0, health: 50, time: 1, taste: "salty", meal: ["Lunch", "Supper"], goesWith: ["Everything"], goesBadWith: [] },
  { name: "Chocolate", category: "Supermarket", price: 100, energy: 75, protein: 10, vitamins: 5, health: 25, time: 1, taste: "sweet", meal: ["Breakfast", "Lunch"], goesWith: ["Bread"], goesBadWith: [] },
  { name: "Popcorn", category: "Supermarket", price: 30, energy: 70, protein: 15, vitamins: 20, health: 55, time: 3, taste: "salty", meal: ["Lunch", "Supper"], goesWith: [], goesBadWith: [] },
  { name: "Crisps", category: "Supermarket", price: 50, energy: 70, protein: 10, vitamins: 10, health: 30, time: 1, taste: "salty", meal: ["Lunch"], goesWith: [], goesBadWith: [] },
  { name: "Noodles", category: "Supermarket", price: 45, energy: 85, protein: 12, vitamins: 10, health: 38, time: 5, taste: "salty", meal: ["Lunch", "Supper"], goesWith: ["Eggs", "Sosi"], goesBadWith: [] },

  // ============ INGREDIENTS ============
  { name: "Cooking Oil", category: "Ingredient", price: 200, energy: 50, protein: 0, vitamins: 0, health: 40, time: 1, taste: "neutral", meal: ["Lunch", "Supper"], goesWith: ["Everything"], goesBadWith: [] },
  { name: "Royco", category: "Ingredient", price: 20, energy: 5, protein: 5, vitamins: 10, health: 30, time: 1, taste: "salty", meal: ["Lunch", "Supper"], goesWith: ["Beef Stew", "Rice", "Beans"], goesBadWith: [] },
  { name: "Curry Powder", category: "Ingredient", price: 30, energy: 5, protein: 5, vitamins: 15, health: 55, time: 1, taste: "spicy", meal: ["Lunch", "Supper"], goesWith: ["Rice", "Pilau"], goesBadWith: [] },
  { name: "Pilau Masala", category: "Ingredient", price: 40, energy: 5, protein: 5, vitamins: 15, health: 55, time: 1, taste: "spicy", meal: ["Lunch", "Supper"], goesWith: ["Pilau"], goesBadWith: [] },
  { name: "Garlic", category: "Ingredient", price: 20, energy: 10, protein: 10, vitamins: 60, health: 90, time: 2, taste: "sharp", meal: ["Lunch", "Supper"], goesWith: ["Beef Stew", "Rice"], goesBadWith: [] },
  { name: "Ginger", category: "Ingredient", price: 20, energy: 10, protein: 5, vitamins: 55, health: 88, time: 2, taste: "sharp", meal: ["Lunch", "Supper"], goesWith: ["Tea", "Beef Stew"], goesBadWith: [] },
  { name: "Chili", category: "Ingredient", price: 10, energy: 10, protein: 5, vitamins: 70, health: 85, time: 1, taste: "hot", meal: ["Lunch", "Supper"], goesWith: ["Everything"], goesBadWith: [] },
  { name: "Tomato Paste", category: "Ingredient", price: 50, energy: 15, protein: 5, vitamins: 60, health: 70, time: 2, taste: "sour", meal: ["Lunch", "Supper"], goesWith: ["Spaghetti", "Rice"], goesBadWith: [] },
  { name: "Flour", category: "Ingredient", price: 150, energy: 85, protein: 15, vitamins: 10, health: 55, time: 15, taste: "neutral", meal: ["Lunch", "Supper"], goesWith: ["Chapati", "Mandazi"], goesBadWith: [] },
  { name: "Maize Flour", category: "Ingredient", price: 130, energy: 90, protein: 12, vitamins: 10, health: 62, time: 15, taste: "neutral", meal: ["Lunch", "Supper"], goesWith: ["Ugali"], goesBadWith: [] },
  { name: "Dhania", category: "Ingredient", price: 10, energy: 10, protein: 10, vitamins: 80, health: 90, time: 1, taste: "fresh", meal: ["Lunch", "Supper"], goesWith: ["Everything"], goesBadWith: [] },
  { name: "Lemon", category: "Ingredient", price: 10, energy: 15, protein: 5, vitamins: 90, health: 95, time: 1, taste: "sour", meal: ["Lunch", "Supper"], goesWith: ["Fish", "Tea"], goesBadWith: [] },
  { name: "Baking Powder", category: "Ingredient", price: 30, energy: 0, protein: 0, vitamins: 0, health: 40, time: 1, taste: "neutral", meal: ["Breakfast"], goesWith: ["Mandazi", "Cake"], goesBadWith: [] },
  { name: "Ketchup", category: "Ingredient", price: 120, energy: 50, protein: 5, vitamins: 10, health: 30, time: 1, taste: "sweet", meal: ["Lunch", "Supper"], goesWith: ["Chips", "Sausage"], goesBadWith: [] },

  // ============ STREET FOOD ============
  { name: "Smocha", category: "Street Food", price: 70, energy: 85, protein: 65, vitamins: 25, health: 50, time: 3, taste: "smoky", meal: ["Lunch", "Supper"], isStreetFood: true, goesWith: ["Kachumbari", "Soda"], goesBadWith: [] },
  { name: "Smokie Pasua", category: "Street Food", price: 50, energy: 65, protein: 70, vitamins: 50, health: 55, time: 3, taste: "spicy", meal: ["Lunch", "Supper"], isStreetFood: true, goesWith: ["Chili"], goesBadWith: [] },
  { name: "Mayai Pasua", category: "Street Food", price: 50, energy: 60, protein: 92, vitamins: 55, health: 78, time: 3, taste: "spicy", meal: ["Lunch", "Supper"], isStreetFood: true, goesWith: ["Chili"], goesBadWith: [] },
  { name: "Rolex", category: "Street Food", price: 80, energy: 85, protein: 80, vitamins: 30, health: 62, time: 5, taste: "soft", meal: ["Breakfast", "Lunch", "Supper"], isStreetFood: true, goesWith: ["Kachumbari"], goesBadWith: [] },
  { name: "Chips Mayai", category: "Street Food", price: 130, energy: 90, protein: 75, vitamins: 25, health: 45, time: 10, taste: "salty", meal: ["Lunch", "Supper"], isStreetFood: true, goesWith: ["Kachumbari"], goesBadWith: [] },
  { name: "Chips Mwitu", category: "Street Food", price: 50, energy: 88, protein: 10, vitamins: 15, health: 35, time: 8, taste: "salty", meal: ["Lunch", "Supper"], isStreetFood: true, goesWith: ["Kachumbari"], goesBadWith: [] },
  { name: "Smocha + Mayai", category: "Street Food", price: 100, energy: 88, protein: 85, vitamins: 30, health: 60, time: 5, taste: "smoky", meal: ["Lunch", "Supper"], isStreetFood: true, goesWith: [], goesBadWith: [] },
  { name: "Mandazi + Chai", category: "Street Food", price: 40, energy: 75, protein: 15, vitamins: 10, health: 48, time: 2, taste: "sweet", meal: ["Breakfast"], isStreetFood: true, goesWith: [], goesBadWith: [] },
  { name: "Mahindi Choma", category: "Street Food", price: 40, energy: 80, protein: 15, vitamins: 35, health: 80, time: 10, taste: "smoky", meal: ["Lunch", "Supper"], isStreetFood: true, goesWith: [], goesBadWith: [] },
  { name: "Samosa", category: "Street Food", price: 30, energy: 70, protein: 25, vitamins: 15, health: 42, time: 3, taste: "spicy", meal: ["Breakfast", "Lunch"], isStreetFood: true, goesWith: ["Chili"], goesBadWith: [] },
  { name: "Njugu", category: "Street Food", price: 20, energy: 75, protein: 60, vitamins: 25, health: 82, time: 1, taste: "nutty", meal: ["Breakfast", "Lunch", "Supper"], isStreetFood: true, goesWith: [], goesBadWith: [] },
  { name: "Viazi Karai", category: "Street Food", price: 50, energy: 80, protein: 10, vitamins: 25, health: 45, time: 8, taste: "spicy", meal: ["Lunch", "Supper"], isStreetFood: true, goesWith: ["Chili"], goesBadWith: [] },

  // ============ FRUITS ============
  { name: "Banana", category: "Fruit", price: 10, energy: 85, protein: 8, vitamins: 70, health: 95, time: 1, taste: "sweet", meal: ["Breakfast", "Lunch", "Supper"], goesWith: ["Rice", "Uji", "Bread"], goesBadWith: [] },
  { name: "Mango", category: "Fruit", price: 20, energy: 80, protein: 8, vitamins: 90, health: 96, time: 1, taste: "sweet", meal: ["Breakfast", "Lunch"], goesWith: [], goesBadWith: [] },
  { name: "Orange", category: "Fruit", price: 20, energy: 70, protein: 8, vitamins: 95, health: 97, time: 1, taste: "sour", meal: ["Breakfast", "Lunch"], goesWith: [], goesBadWith: [] },
  { name: "Apple", category: "Fruit", price: 30, energy: 70, protein: 5, vitamins: 85, health: 95, time: 1, taste: "sweet", meal: ["Breakfast", "Lunch"], goesWith: [], goesBadWith: [] },
  { name: "Pineapple", category: "Fruit", price: 30, energy: 75, protein: 5, vitamins: 90, health: 94, time: 1, taste: "sweet", meal: ["Breakfast", "Lunch"], goesWith: [], goesBadWith: [] },
  { name: "Watermelon", category: "Fruit", price: 20, energy: 60, protein: 5, vitamins: 80, health: 93, time: 1, taste: "sweet", meal: ["Breakfast", "Lunch"], goesWith: [], goesBadWith: [] },
  { name: "Pawpaw", category: "Fruit", price: 20, energy: 70, protein: 5, vitamins: 88, health: 94, time: 1, taste: "sweet", meal: ["Breakfast", "Lunch"], goesWith: [], goesBadWith: [] },

  // ============ DRINKS ============
  { name: "Tea", category: "Drink", price: 20, energy: 40, protein: 5, vitamins: 10, health: 60, time: 5, taste: "hot", meal: ["Breakfast"], goesWith: ["Mandazi", "Bread"], goesBadWith: [] },
  { name: "Maziwa Fresh", category: "Drink", price: 30, energy: 65, protein: 60, vitamins: 50, health: 85, time: 2, taste: "creamy", meal: ["Breakfast"], goesWith: ["Bread"], goesBadWith: [] }
];

window.getFoodByName = function(name) { return window.FOODS.find(f => f.name === name); };
window.getStreetFoods = function() { return window.FOODS.filter(f => f.isStreetFood); };
window.getStreetFoodForSavings = function(savings) {
  let list = window.getStreetFoods().filter(f => f.price <= savings);
  list.sort((a, b) => b.health - a.health);
  return list[0] || null;
};