// ============================================================
// COMRADE MEAL AI - STORAGE (storage.js)
// Saves everything on phone - 100% Offline
// No Registration, No Password, Only Name
// ============================================================

// ---------- 1. USER PROFILE - ONLY NAME ----------
function getUserProfile() {
  let data = localStorage.getItem("comrade_user");
  if (!data) return null;
  return JSON.parse(data);
}

function saveUserProfile(name) {
  // Name is the only thing we ask. No password, no email.
  let profile = {
    name: name.trim(),
    createdAt: new Date().toISOString(),
    totalSavings: 0,
    totalMeals: 0,
    favourites: [], // Foods user liked
    disliked: [],   // Foods user pressed "Not this"
    ownedFoods: [], // Foods user has at home now
    history: [],    // Last meals
    supperTime: "19:30"
  };
  localStorage.setItem("comrade_user", JSON.stringify(profile));
  return profile;
}

function isFirstTimeUser() {
  return getUserProfile() === null;
}

function getUserName() {
  let profile = getUserProfile();
  return profile ? profile.name : "Comrade";
}

// ---------- 2. FAVOURITES / DISLIKED - AI LEARNS TASTE ----------
function addToFavourites(foodName) {
  let profile = getUserProfile();
  if (!profile) return;
  if (!profile.favourites.includes(foodName)) {
    profile.favourites.push(foodName);
  }
  // If it was disliked before, remove from disliked
  profile.disliked = profile.disliked.filter(f => f !== foodName);
  localStorage.setItem("comrade_user", JSON.stringify(profile));
}

function addToDisliked(foodName) {
  let profile = getUserProfile();
  if (!profile) return;
  if (!profile.disliked.includes(foodName)) {
    profile.disliked.push(foodName);
  }
  // Remove from favourites
  profile.favourites = profile.favourites.filter(f => f !== foodName);
  localStorage.setItem("comrade_user", JSON.stringify(profile));
  // AI will never suggest this again - this is the learning
}

// ---------- 3. HISTORY - WHAT YOU ATE ----------
function addMealToHistory(mealData) {
  // mealData = { mealType: "Supper", foods: "Rice + Cabbage", cost: 30, budget: 40, savings: 10, date: "2026-..." }
  let profile = getUserProfile();
  if (!profile) return;

  let entry = {
    ...mealData,
    date: new Date().toISOString(),
    dateString: new Date().toDateString(),
    time: `${String(new Date().getHours()).padStart(2, "0")}:${String(new Date().getMinutes()).padStart(2, "0")}`
  };

  profile.history.unshift(entry); // Newest first
  if (profile.history.length > 50) {
    profile.history = profile.history.slice(0, 50);
  }

  // Update totals
  profile.totalMeals += 1;
  profile.totalSavings += mealData.savings || 0;

  localStorage.setItem("comrade_user", JSON.stringify(profile));

  // Also update supper learning if it's supper
  if (mealData.mealType === "Supper") {
    recordSupperEaten(entry.time);
    updateStreak();
  }

  return profile;
}

function getHistory() {
  let profile = getUserProfile();
  return profile ? profile.history : [];
}

function getTodayHistory() {
  let today = new Date().toDateString();
  return getHistory().filter(h => h.dateString === today);
}

// ---------- 4. OWNED FOODS - WHAT YOU HAVE AT HOME ----------
function saveOwnedFoods(foodsArray) {
  // foodsArray = ["Rice", "Cabbage", "Banana"]
  let profile = getUserProfile();
  if (!profile) return;
  profile.ownedFoods = foodsArray;
  localStorage.setItem("comrade_user", JSON.stringify(profile));
}

function getOwnedFoods() {
  let profile = getUserProfile();
  return profile ? profile.ownedFoods : [];
}

// ---------- 5. SAVINGS - TOTAL SAVINGS + STREET FOOD GOAL ----------
function getTotalSavings() {
  let profile = getUserProfile();
  return profile ? profile.totalSavings : 0;
}

function getSavingsGoalMessage() {
  let total = getTotalSavings();
  let name = getUserName();
  if (total === 0) return `${name}, you have not saved anything yet. Let's save today!`;

  // What can total savings buy?
  let streetFood = getStreetFoodForSavings(total);
  if (streetFood) {
    return `${name}, you have saved a total of ${total}/= ! That can buy you a ${streetFood.name} right now!`;
  }
  return `${name}, you have saved a total of ${total}/=. Keep going, you are almost at a Smocha (70/=).`;
}

// ---------- 6. RESET - IF USER WANTS TO START FRESH ----------
function clearAllData() {
  localStorage.removeItem("comrade_user");
  localStorage.removeItem("comrade_supper");
  localStorage.removeItem("comrade_budget");
}

// ---------- 7. GET FULL DATA FOR AI ----------
function getUserDataForAI() {
  let profile = getUserProfile();
  if (!profile) {
    return {
      name: "Comrade",
      favourites: [],
      disliked: [],
      ownedFoods: [],
      history: []
    };
  }
  return {
    name: profile.name,
    favourites: profile.favourites,
    disliked: profile.disliked,
    ownedFoods: profile.ownedFoods,
    history: profile.history,
    totalSavings: profile.totalSavings
  };
}