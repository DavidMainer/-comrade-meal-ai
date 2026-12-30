// ============================================================
// COMRADE MEAL AI - V2 - SUPER INTELLIGENT AI BRAIN
// Expert System + Scoring + Memory + Hunger + Budget Optimizer
// 100% Offline - No Server - No Internet
// ============================================================

// ---------- 1. MAIN FUNCTION - Called by app.js ----------
window.findBestMeals = function(userFoods, budget, mealType, userData) {
  // userFoods = ["Rice", "Cooking Oil", "Salt"] - foods user has
  // budget = 55
  // mealType = "Supper" / "Lunch" / "Breakfast"
  // userData = { name, favourites, disliked, history, lastLunchTime, currentHour }

  userData = userData || {};
  userData.ownedFoods = userFoods || [];
  userData.name = userData.name || "Comrade";

  // Step 1: Create all possible combinations
  let combos = createSmartCombinations(userFoods, budget, mealType, userData);

  // Step 2: Score every combination
  let scored = [];
  for (let i = 0; i < combos.length; i++) {
    let result = scoreCombination(combos[i], budget, mealType, userData);
    if (result.isValid) scored.push(result);
  }

  // Step 3: If no combo found, suggest street food only
  if (scored.length === 0) {
    let street = getSmartStreetFallback(budget, mealType, userData);
    if (street) scored.push(street);
  }

  // Step 4: Sort by total score - smartest first
  scored.sort((a, b) => b.totalScore - a.totalScore);

  // Step 5: Remove duplicates - same food names
  let seen = {};
  let unique = [];
  for (let s of scored) {
    if (!seen[s.foodNames]) {
      seen[s.foodNames] = true;
      unique.push(s);
    }
  }

  // Return top 5
  return unique.slice(0, 5);
};

// ---------- 2. CREATE COMBINATIONS - Smart, Not Random ----------
function createSmartCombinations(userFoods, budget, mealType, userData) {
  let foods = window.FOODS || [];
  let combos = [];

  // Filter foods for this meal type
  let mealFoods = foods.filter(f => {
    if (!f.meal) return true;
    return f.meal.includes(mealType);
  });

  // If user has NO food, suggest street food only - smart
  if (!userFoods || userFoods.length === 0) {
    let streetFoods = mealFoods.filter(f => f.isStreetFood);
    for (let f of streetFoods) {
      if (f.price <= budget) combos.push([f]);
    }
    return combos;
  }

  // Get owned food objects
  let ownedObjs = [];
  for (let name of userFoods) {
    let f = window.getFoodByName(name);
    if (f) ownedObjs.push(f);
  }

  // RULE 1: Use owned food + 1 food to buy (2-food combo) - most common
  for (let owned of ownedObjs) {
    for (let other of mealFoods) {
      if (other.name === owned.name) continue;
      // Don't combine two ingredients alone (e.g. Salt + Oil is not a meal)
      if (owned.category === "Ingredient" && other.category === "Ingredient") continue;
      // Don't combine two drinks alone
      if (owned.category === "Drink" && other.category === "Drink") continue;
      // Must be affordable if we buy the other one
      let cost = 0;
      if (!userFoods.includes(other.name)) cost = other.price;
      if (cost > budget) continue;
      combos.push([owned, other]);
    }
  }

  // RULE 2: Owned food + 2 foods to buy (3-food combo) - for balanced meals
  // Example: Rice (owned) + Cabbage (buy) + Banana (buy) = balanced
  for (let owned of ownedObjs) {
    for (let i = 0; i < mealFoods.length; i++) {
      for (let j = i + 1; j < mealFoods.length; j++) {
        let a = mealFoods[i];
        let b = mealFoods[j];
        if (a.name === owned.name || b.name === owned.name) continue;
        if (a.category === "Ingredient" && b.category === "Ingredient") continue;
        let cost = 0;
        if (!userFoods.includes(a.name)) cost += a.price;
        if (!userFoods.includes(b.name)) cost += b.price;
        if (cost > budget) continue;
        // Only keep if combo has potential to be balanced
        // Must have at least 2 different categories
        let cats = [owned.category, a.category, b.category];
        let uniqueCats = [...new Set(cats)];
        if (uniqueCats.length < 2) continue;
        combos.push([owned, a, b]);
        if (combos.length > 800) break; // Limit for speed
      }
      if (combos.length > 800) break;
    }
    if (combos.length > 800) break;
  }

  // RULE 3: Two owned foods + 1 to buy - if user has many foods
  if (ownedObjs.length >= 2) {
    for (let i = 0; i < ownedObjs.length; i++) {
      for (let j = i + 1; j < ownedObjs.length; j++) {
        for (let other of mealFoods) {
          if (other.name === ownedObjs[i].name || other.name === ownedObjs[j].name) continue;
          let cost = 0;
          if (!userFoods.includes(other.name)) cost = other.price;
          if (cost > budget) continue;
          combos.push([ownedObjs[i], ownedObjs[j], other]);
        }
      }
    }
  }

  // RULE 4: Street food as single option - always consider it
  let streetFoods = mealFoods.filter(f => f.isStreetFood && f.price <= budget);
  for (let f of streetFoods) combos.push([f]);

  return combos;
}

// ---------- 3. SCORING - THE INTELLIGENCE ----------
function scoreCombination(combo, budget, mealType, userData) {
  let score = 0;
  let reasons = [];
  let totalCost = 0;

  // Calculate real cost: Owned = 0, To buy = price
  for (let f of combo) {
    if (!userData.ownedFoods.includes(f.name)) {
      totalCost += f.price;
    }
  }

  // 1. BUDGET CHECK
  if (totalCost > budget) return { isValid: false };
  let savings = budget - totalCost;
  score += 20;
  reasons.push("Within budget");

  // 2. SAVINGS SCORE - Saving is good, but not too cheap (starving)
  if (savings >= 5 && savings <= 30) { score += 12; reasons.push("Good saving"); }
  else if (savings > 30) { score += 8; reasons.push("You save a lot"); }
  else if (savings === 0) { score += 5; }

  // 3. BALANCED DIET - Most important - 30 points
  let hasCarb = combo.some(f => f.category === "Carb");
  let hasProtein = combo.some(f => f.category === "Protein" || f.category === "Traditional");
  let hasVeg = combo.some(f => f.category === "Vegetable");
  let hasFruit = combo.some(f => f.category === "Fruit");
  let hasTraditional = combo.some(f => f.category === "Traditional");

  let balanceCount = 0;
  if (hasCarb) balanceCount++;
  if (hasProtein || hasTraditional) balanceCount++;
  if (hasVeg) balanceCount++;
  if (hasFruit) balanceCount++;

  if (balanceCount >= 3) { score += 30; reasons.push("Fully balanced"); }
  else if (balanceCount === 2) { score += 20; reasons.push("Balanced"); }
  else if (balanceCount === 1) { score += 5; }

  // Special bonus: Njahi + Avocado, Ugali + Mala, Rice + Njahi - traditional perfect combos
  let names = combo.map(f => f.name);
  if (names.includes("Njahi") && names.includes("Avocado")) { score += 12; reasons.push("Njahi + Avocado = perfect protein"); }
  if (names.includes("Ugali") && (names.includes("Mala") || names.includes("Maziwa Mala"))) { score += 12; reasons.push("Ugali + Mala = traditional perfect"); }
  if (names.includes("Rice") && names.includes("Njahi")) { score += 10; reasons.push("Rice + Njahi = strong protein"); }
  if (names.includes("Githeri") && names.includes("Avocado")) { score += 10; reasons.push("Githeri + Avocado = classic"); }
  if (names.includes("Indomie") && names.includes("Eggs")) { score += 8; reasons.push("Indomie + Eggs = comrade classic"); }

  // 4. TASTE COMPATIBILITY - Knows what tastes good
  let tasteScore = 0;
  for (let i = 0; i < combo.length; i++) {
    for (let j = i + 1; j < combo.length; j++) {
      let a = combo[i], b = combo[j];
      if (a.goesWith && a.goesWith.includes(b.name)) tasteScore += 10;
      if (a.goesWith && a.goesWith.includes("Everything")) tasteScore += 2;
      if (a.goesBadWith && a.goesBadWith.includes(b.name)) tasteScore -= 30;
      if (b.goesBadWith && b.goesBadWith.includes(a.name)) tasteScore -= 30;
    }
  }
  score += tasteScore;
  if (tasteScore >= 10) reasons.push("Tastes great together");
  if (tasteScore < 0) reasons.push("Taste clash");

  // 5. HEALTH SCORE
  let avgHealth = combo.reduce((s, f) => s + (f.health || 50), 0) / combo.length;
  score += Math.round(avgHealth / 4); // 0-25 points
  if (avgHealth >= 85) { score += 5; reasons.push("Very healthy"); }
  if (avgHealth < 40) { score -= 10; reasons.push("Not very healthy"); }

  // 6. COOKING TIME - Comrade is tired, fast is better
  let totalTime = combo.reduce((s, f) => s + (f.time || 10), 0);
  if (mealType === "Supper" && totalTime <= 15) { score += 12; reasons.push("Fast to cook"); }
  else if (mealType === "Breakfast" && totalTime <= 8) { score += 12; reasons.push("Fast breakfast"); }
  else if (totalTime > 60) { score -= 8; reasons.push("Takes long to cook"); }

  // 7. SUPPER INTELLIGENCE - Late = Light
  let hour = new Date().getHours();
  if (mealType === "Supper") {
    if (hour >= 21) {
      let totalEnergy = combo.reduce((s, f) => s + (f.energy || 50), 0);
      if (totalEnergy < 180) { score += 15; reasons.push("Light for late night - good sleep"); }
      else { score -= 15; reasons.push("Too heavy for late night"); }
    }
    // Don't suggest heavy Ugali + Beans at 10 PM
    if (hour >= 22 && names.includes("Ugali") && names.includes("Beans")) { score -= 10; }
  }

  // 8. HUNGER INTELLIGENCE - If very hungry, need bigger portion
  if (userData.hungerLevel === "Very Hungry") {
    let totalEnergy = combo.reduce((s, f) => s + (f.energy || 50), 0);
    if (totalEnergy >= 160) { score += 10; reasons.push("Big enough - you are very hungry"); }
    else { score -= 5; }
  }

  // 9. MEMORY - Learn from Likes / Dislikes - THIS IS REAL LEARNING
  if (userData.disliked) {
    for (let f of combo) {
      if (userData.disliked.includes(f.name)) {
        score -= 60; // Strong penalty - never suggest disliked
        reasons.push("You disliked " + f.name + " before");
      }
    }
  }
  if (userData.favourites) {
    for (let f of combo) {
      if (userData.favourites.includes(f.name)) {
        score += 12;
        reasons.push("You love " + f.name);
      }
    }
  }
  // Don't repeat yesterday's meal unless user loved it
  if (userData.lastMeal) {
    let lastNames = userData.lastMeal.split(" + ");
    let isSame = combo.every(f => lastNames.includes(f.name)) && combo.length === lastNames.length;
    if (isSame && !combo.some(f => (userData.favourites || []).includes(f.name))) {
      score -= 15;
      reasons.push("You ate this yesterday - try something new");
    }
  }

  // 10. STREET FOOD BONUS - If budget low, street food is smarter than cooking
  if (combo.length === 1 && combo[0].isStreetFood) {
    score += 14;
    reasons.push("Smart street food - no cooking, no gas");
  }

  // 11. INGREDIENT CHECK - If user has Cooking Oil + Salt, cooking is easier
  if (userData.ownedFoods.includes("Cooking Oil") && userData.ownedFoods.includes("Salt")) {
    score += 5;
    reasons.push("You have Oil + Salt - easy to cook");
  }

  // 12. PENALTY: Don't suggest ingredient alone as meal
  if (combo.length === 1 && combo[0].category === "Ingredient") {
    return { isValid: false };
  }
  if (combo.every(f => f.category === "Ingredient")) {
    return { isValid: false };
  }

  return {
    isValid: true,
    foods: combo,
    foodNames: combo.map(f => f.name).join(" + "),
    totalCost: totalCost,
    budget: budget,
    savings: savings,
    totalScore: score,
    reasons: reasons,
    avgHealth: Math.round(avgHealth),
    isStreetFood: combo.length === 1 && !!combo[0].isStreetFood,
    cookingTime: totalTime
  };
}

// ---------- 4. STREET FOOD FALLBACK ----------
function getSmartStreetFallback(budget, mealType, userData) {
  let streetFoods = window.getStreetFoods ? window.getStreetFoods() : [];
  let affordable = streetFoods.filter(f => f.price <= budget && f.meal.includes(mealType));
  if (affordable.length === 0) return null;
  affordable.sort((a, b) => b.health - a.health);
  let best = affordable[0];
  return {
    isValid: true,
    foods: [best],
    foodNames: best.name,
    totalCost: best.price,
    budget: budget,
    savings: budget - best.price,
    totalScore: 50,
    reasons: ["Smart street food - no cooking"],
    avgHealth: best.health,
    isStreetFood: true,
    cookingTime: best.time
  };
}

// ---------- 5. SAVINGS TO STREET FOOD - Smart ----------
window.getSmartSavingsMessage = function(savings, userName, budget) {
  if (savings <= 0) return userName + ", you used your full budget. No savings today, but you ate well.";
  let street = window.getStreetFoodForSavings ? window.getStreetFoodForSavings(savings) : null;
  if (street) {
    return userName + ", you saved " + savings + "/=. That is exactly enough for " + street.name + " (" + street.price + "/=). Save it, tomorrow you can enjoy " + street.name + " without spending extra.";
  }
  if (savings < 20) {
    return userName + ", you saved " + savings + "/=. Keep it. If you save " + (20 - savings) + "/= more tomorrow, you can buy Njugu or Samosa.";
  }
  // Find next street food you are close to
  let allStreet = window.getStreetFoods ? window.getStreetFoods() : [];
  let next = allStreet.find(f => f.price > savings);
  if (next) {
    return userName + ", you saved " + savings + "/=. If you save " + (next.price - savings) + "/= more, you can get a " + next.name + " (" + next.price + "/=). Keep going!";
  }
  return userName + ", you saved " + savings + "/=. Good job! Keep it for tomorrow.";
};

// ---------- 6. HUMAN TALK - AI Speaks Like A Comrade ----------
window.generateAIMessage = function(result, userName, mealType) {
  let msg = userName + ", ";
  let hour = new Date().getHours();

  if (mealType === "Supper") {
    if (hour >= 21) msg += "it's late, so I picked something light for you. ";
    else msg += "for supper, I found the best option for you. ";
  } else if (mealType === "Lunch") {
    msg += "for lunch, you need energy for afternoon classes. ";
  } else {
    msg += "for breakfast, you need something fast and light. ";
  }

  msg += "Take " + result.foodNames + ". It will cost you " + result.totalCost + "/=. ";

  if (result.savings > 0) {
    msg += "Your budget was " + result.budget + "/=, so you will save " + result.savings + "/=. ";
  }

  if (result.reasons.includes("Fully balanced")) msg += "This is a fully balanced meal - energy, protein and vitamins. ";
  if (result.avgHealth >= 85) msg += "Very healthy choice. ";
  if (result.cookingTime <= 10) msg += "And it's fast to cook. ";

  msg += window.getSmartSavingsMessage(result.savings, userName, result.budget);
  return msg;
};

// ---------- 7. HUNGER + DAILY PLAN ----------
window.getHungerLevel = function(lastLunchTime) {
  let now = new Date();
  let nowMins = now.getHours() * 60 + now.getMinutes();
  let parts = (lastLunchTime || "13:00").split(":");
  let lunchMins = parseInt(parts[0]) * 60 + parseInt(parts[1]);
  let diff = (nowMins - lunchMins) / 60;
  if (diff >= 7) return { level: "Very Hungry", message: "You last ate 7+ hours ago. You need a bigger portion now.", portion: "Large" };
  if (diff >= 5) return { level: "Hungry", message: "You are hungry. Eat a full meal.", portion: "Normal" };
  if (diff >= 3) return { level: "A bit hungry", message: "You are a bit hungry. A light meal is enough.", portion: "Small" };
  return { level: "Not too hungry", message: "You ate recently. Take something light.", portion: "Small" };
};

window.planFullDay = function(totalBudget, userName) {
  let breakfast = Math.round(totalBudget * 0.2);
  let lunch = Math.round(totalBudget * 0.4);
  let supper = totalBudget - breakfast - lunch;
  return {
    breakfast: breakfast,
    lunch: lunch,
    supper: supper,
    message: userName + ", with " + totalBudget + "/= for today, use " + breakfast + "/= for breakfast, " + lunch + "/= for lunch, and keep " + supper + "/= for supper. That way you won't sleep hungry."
  };
};

// ---------- 8. SUPPER LEARNING ----------
window.recordSupperEaten = function(timeStr) {
  try {
    let data = JSON.parse(localStorage.getItem("comrade_supper") || '{"history":[]}');
    data.history = data.history || [];
    data.history.push(timeStr);
    if (data.history.length > 7) data.history = data.history.slice(-7);
    localStorage.setItem("comrade_supper", JSON.stringify(data));
    return { updated: false, newTime: timeStr };
  } catch(e) { return { updated: false }; }
};