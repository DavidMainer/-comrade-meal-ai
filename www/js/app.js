// ============================================================
// COMRADE MEAL AI - V2 - APP CONTROLLER
// Connects: foods.js + ai.js + Dashboard + Pantry + Home
// No onclick in HTML. All listeners here. No "not defined" errors.
// ============================================================

let selectedMeal = "Supper";
let selectedFoods = [];
let pantryCat = "All";
let userName = "";
let userFavourites = [];
let userDisliked = [];
let userHistory = [];
let lastMealName = "";

// ---------- LOAD SAVED ----------
function loadSaved() {
  try {
    let raw = localStorage.getItem("comrade_user");
    if (raw) {
      let p = JSON.parse(raw);
      userName = p.name || "";
      selectedFoods = p.ownedFoods || [];
      userFavourites = p.favourites || [];
      userDisliked = p.disliked || [];
      userHistory = p.history || [];
      if (userHistory.length > 0) lastMealName = userHistory[0].foods || "";
    }
  } catch(e) { console.log("Load error", e); }
}
loadSaved();

function saveAll() {
  try {
    localStorage.setItem("comrade_user", JSON.stringify({
      name: userName,
      ownedFoods: selectedFoods,
      favourites: userFavourites,
      disliked: userDisliked,
      history: userHistory
    }));
  } catch(e) {}
}

function showToast(msg) {
  let t = document.getElementById("toast");
  if (!t) return;
  t.textContent = msg;
  t.className = "toast show";
  setTimeout(() => { t.className = "toast"; }, 3500);
}

// ---------- SCREEN SWITCHING ----------
function hideAll() {
  ["welcome-screen", "pantry-screen", "home-screen", "dashboard-screen"].forEach(id => {
    let el = document.getElementById(id);
    if (el) el.style.display = "none";
  });
}
function showWelcome() { hideAll(); document.getElementById("welcome-screen").style.display = "flex"; }
function showPantry() {
  hideAll();
  document.getElementById("pantry-screen").style.display = "block";
  document.getElementById("pantry-greeting").textContent = "Hello, " + userName;
  renderPantryList("");
  renderPantryOwned();
}
function showHome() {
  hideAll();
  document.getElementById("home-screen").style.display = "block";
  document.getElementById("greeting-text").textContent = "Hello, " + userName;
  document.getElementById("avatar-letter").textContent = userName ? userName.charAt(0).toUpperCase() : "M";
  updateHomeSummary();
  renderHistory();
}
function showDashboard() {
  hideAll();
  document.getElementById("dashboard-screen").style.display = "block";
  document.getElementById("dashboard-greeting").textContent = userName + "'s Store";
  renderDashboard();
}
function updateHomeSummary() {
  let count = selectedFoods.length;
  let summary = document.getElementById("house-summary-text");
  if (summary) summary.textContent = count === 0 ? "You have 0 foods at home. Tap Dashboard icon to add." : "You have " + count + " foods at home. AI will use them.";
  let previewCount = document.getElementById("preview-count");
  if (previewCount) previewCount.textContent = count + " foods";
  let previewList = document.getElementById("preview-list");
  if (previewList) {
    if (count === 0) previewList.textContent = "No food yet - Tap to add Njahi, Maziwa, Mala...";
    else previewList.textContent = selectedFoods.slice(0, 4).join(", ") + (count > 4 ? " + " + (count - 4) + " more" : "");
  }
  let badge = document.getElementById("dashboard-count-badge");
  if (badge) badge.textContent = count;
}

// ---------- FOOD TOGGLE - Used everywhere ----------
function toggleFood(name) {
  if (selectedFoods.includes(name)) {
    selectedFoods = selectedFoods.filter(f => f !== name);
  } else {
    selectedFoods.push(name);
  }
  saveAll();
  // Refresh all views
  renderPantryOwned();
  renderPantryList(document.getElementById("pantry-search") ? document.getElementById("pantry-search").value : "");
  renderDashboard();
  updateHomeSummary();
}

// ---------- PANTRY PAGE - First time ----------
function renderPantryList(query) {
  let box = document.getElementById("pantry-results");
  if (!box) return;
  let q = (query || "").toLowerCase().trim();
  let foods = window.FOODS || [];
  let filtered = foods.filter(f => {
    if (pantryCat !== "All" && f.category !== pantryCat) return false;
    if (q && !f.name.toLowerCase().includes(q)) return false;
    return true;
  });
  if (!q) filtered = filtered.slice(0, 30);
  if (filtered.length === 0) {
    box.innerHTML = '<p class="hint">No match for "' + q + '". Try Njahi, Maziwa, Egg.</p>';
    return;
  }
  let html = "";
  for (let f of filtered) {
    let added = selectedFoods.includes(f.name);
    html += '<div class="search-item"><span>' + f.name + ' <span style="color:#7A736B">• ' + f.category + ' • ' + f.price + '/=</span></span><button type="button" class="btn-add pantry-add-btn" data-name="' + f.name + '">' + (added ? "Added" : "+ Add") + '</button></div>';
  }
  box.innerHTML = html;
  box.querySelectorAll(".pantry-add-btn").forEach(b => {
    b.addEventListener("click", function() { toggleFood(this.getAttribute("data-name")); });
  });
}
function renderPantryOwned() {
  let box = document.getElementById("pantry-owned-list");
  let empty = document.getElementById("pantry-empty");
  if (!box) return;
  if (selectedFoods.length === 0) {
    box.innerHTML = "";
    if (empty) empty.style.display = "block";
    return;
  }
  if (empty) empty.style.display = "none";
  let html = "";
  for (let name of selectedFoods) {
    html += '<span class="food-chip">' + name + ' <button type="button" class="chip-close pantry-remove-btn" data-name="' + name + '">x</button></span>';
  }
  box.innerHTML = html;
  box.querySelectorAll(".pantry-remove-btn").forEach(b => b.addEventListener("click", function() { toggleFood(this.getAttribute("data-name")); }));
}

// ---------- DASHBOARD - Grouped by category ----------
function renderDashboard() {
  let foods = window.FOODS || [];
  // Summary
  let summary = document.getElementById("dashboard-summary");
  if (summary) summary.textContent = "You have " + selectedFoods.length + " foods. AI uses these to suggest meals.";
  let badge = document.getElementById("dashboard-count-badge");
  if (badge) badge.textContent = selectedFoods.length;

  let categories = ["Carb", "Protein", "Vegetable", "Traditional", "Supermarket", "Ingredient", "Fruit", "Street Food"];
  for (let cat of categories) {
    let listEl = document.getElementById("list-" + cat);
    let countEl = document.getElementById("count-" + cat);
    if (!listEl) continue;
    // Owned foods in this category
    let ownedInCat = selectedFoods.filter(name => {
      let f = window.getFoodByName ? window.getFoodByName(name) : foods.find(x => x.name === name);
      return f && f.category === cat;
    });
    if (countEl) countEl.textContent = ownedInCat.length === 0 ? "" : "(" + ownedInCat.length + ")";
    if (ownedInCat.length === 0) {
      listEl.innerHTML = '<p class="hint">No ' + cat + ' yet. Search above to add.</p>';
    } else {
      let html = "";
      for (let name of ownedInCat) {
        let f = window.getFoodByName ? window.getFoodByName(name) : null;
        let price = f ? f.price + "/=" : "";
        html += '<div class="dash-item"><span>' + name + ' <span style="color:#7A736B">• ' + price + '</span></span><button type="button" class="dash-remove-btn" data-name="' + name + '">Remove</button></div>';
      }
      listEl.innerHTML = html;
      listEl.querySelectorAll(".dash-remove-btn").forEach(b => b.addEventListener("click", function() { toggleFood(this.getAttribute("data-name")); }));
    }
  }

  // Dashboard search results
  let searchInput = document.getElementById("dashboard-search");
  let resultsBox = document.getElementById("dashboard-search-results");
  if (searchInput && resultsBox) {
    let q = searchInput.value.toLowerCase().trim();
    if (!q) { resultsBox.innerHTML = ""; return; }
    let matches = foods.filter(f => f.name.toLowerCase().includes(q)).slice(0, 8);
    if (matches.length === 0) { resultsBox.innerHTML = '<p class="hint">No match.</p>'; return; }
    let html = "";
    for (let f of matches) {
      let added = selectedFoods.includes(f.name);
      html += '<div class="search-item"><span>' + f.name + ' • ' + f.category + ' • ' + f.price + '/=</span><button type="button" class="btn-add dash-add-btn" data-name="' + f.name + '">' + (added ? "Added" : "+ Add") + '</button></div>';
    }
    resultsBox.innerHTML = html;
    resultsBox.querySelectorAll(".dash-add-btn").forEach(b => b.addEventListener("click", function() { toggleFood(this.getAttribute("data-name")); }));
  }
}

// ---------- FIND MEAL - Calls Super AI ----------
function findMeal() {
  let budgetInput = document.getElementById("budget-input");
  let budget = parseInt((budgetInput.value || "").replace(/[^0-9]/g, "")) || 0;
  if (budget <= 0) {
    let err = document.getElementById("budget-error");
    err.textContent = "Enter your budget first. Example: 55";
    err.style.display = "block";
    budgetInput.focus();
    return;
  }
  document.getElementById("budget-error").style.display = "none";

  let resultsBox = document.getElementById("results-box");
  resultsBox.style.display = "block";
  resultsBox.innerHTML = '<div class="empty-state"><div class="skeleton" style="width:60%"></div><div class="skeleton" style="width:90%"></div><div class="skeleton" style="width:70%"></div><p class="hint" style="margin-top:12px">AI is thinking for ' + budget + '/=...</p></div>';

  setTimeout(() => {
    // Build userData for Super AI
    let hunger = window.getHungerLevel ? window.getHungerLevel("13:00") : { level: "Hungry" };
    let userData = {
      name: userName,
      ownedFoods: selectedFoods,
      favourites: userFavourites,
      disliked: userDisliked,
      history: userHistory,
      lastMeal: lastMealName,
      hungerLevel: hunger.level
    };

    let results = window.findBestMeals(selectedFoods, budget, selectedMeal, userData);

    if (!results || results.length === 0) {
      resultsBox.innerHTML = '<div class="empty-state"><h3>No meal for ' + budget + '/=</h3><p>Try adding 10/= more. Cheapest: Njugu 20/=, Samosa 30/=.</p></div>';
      return;
    }
    showResults(results, budget);
  }, 500);
}

function showResults(results, budget) {
  let resultsBox = document.getElementById("results-box");
  resultsBox.innerHTML = "";
  let html = "";
  for (let idx = 0; idx < results.length; idx++) {
    let result = results[idx];
    let aiMessage = window.generateAIMessage ? window.generateAIMessage(result, userName, selectedMeal) : userName + ", try " + result.foodNames;
    let lines = "";
    lines += '<div class="summary-line"><span>Budget</span><span><strong>' + budget + '/=</strong></span></div>';
    lines += '<div class="summary-line"><span>Saved</span><span class="summary-save">' + result.savings + '/=</span></div>';
    for (let f of result.foods) {
      if (selectedFoods.includes(f.name)) {
        lines += '<div class="summary-line"><span>' + f.name + '</span><span>Available at home</span></div>';
      } else {
        if (f.category === "Protein" || f.isStreetFood) {
          lines += '<div class="summary-line"><span>' + f.name + ' - Protein / Street food to buy</span><span>' + f.price + '/=</span></div>';
        } else {
          lines += '<div class="summary-line"><span>' + f.name + '</span><span>' + f.price + '/=</span></div>';
        }
      }
    }
    html += '<div class="receipt"><div class="receipt-top"><h3>' + result.foodNames + '</h3>' + (idx === 0 ? '<span class="receipt-badge">TOP PICK</span>' : '') + '</div>' + lines + '<div class="summary-total"><span>Cost</span><span>' + result.totalCost + '/=</span></div><p class="receipt-ai">' + aiMessage + '</p><p class="receipt-reasons">Health ' + result.avgHealth + '% • ' + result.reasons.join(" • ") + '</p><div class="receipt-actions"><button type="button" class="btn-like like-btn" data-names="' + result.foodNames + '">Like</button><button type="button" class="btn-dislike dislike-btn" data-names="' + result.foodNames + '">Not this</button><button type="button" class="btn-cook cook-btn" data-names="' + result.foodNames + '" data-cost="' + result.totalCost + '" data-budget="' + budget + '" data-savings="' + result.savings + '">Cooked</button></div></div>';
  }
  resultsBox.innerHTML = html;

  resultsBox.querySelectorAll(".like-btn").forEach(b => b.addEventListener("click", function() {
    let names = this.getAttribute("data-names").split(" + ");
    for (let n of names) { let t = n.trim(); if (!userFavourites.includes(t)) userFavourites.push(t); }
    userDisliked = userDisliked.filter(f => !names.includes(f));
    saveAll();
    showToast("Saved. I will suggest this more.");
  }));
  resultsBox.querySelectorAll(".dislike-btn").forEach(b => b.addEventListener("click", function() {
    let names = this.getAttribute("data-names").split(" + ");
    for (let n of names) { let t = n.trim(); if (!userDisliked.includes(t)) userDisliked.push(t); }
    userFavourites = userFavourites.filter(f => !names.includes(f));
    saveAll();
    showToast("Noted. I won't suggest this again.");
  }));
  resultsBox.querySelectorAll(".cook-btn").forEach(b => b.addEventListener("click", function() {
    let names = this.getAttribute("data-names");
    let cost = parseInt(this.getAttribute("data-cost"));
    let budg = parseInt(this.getAttribute("data-budget"));
    let sav = parseInt(this.getAttribute("data-savings"));
    let entry = { mealType: selectedMeal, foods: names, cost: cost, budget: budg, savings: sav, dateString: new Date().toDateString() };
    userHistory.unshift(entry);
    if (userHistory.length > 50) userHistory = userHistory.slice(0, 50);
    lastMealName = names;
    saveAll();
    let msg = window.getSmartSavingsMessage ? window.getSmartSavingsMessage(sav, userName, budg) : "Meal saved. You saved " + sav + "/=";
    showToast(msg);
    showHome();
    if (selectedMeal === "Supper" && window.recordSupperEaten) {
      let now = new Date();
      let t = String(now.getHours()).padStart(2, "0") + ":" + String(now.getMinutes()).padStart(2, "0");
      window.recordSupperEaten(t);
    }
  }));

  resultsBox.scrollIntoView({ behavior: "smooth" });
}

function renderHistory() {
  let box = document.getElementById("history-box");
  if (!box) return;
  if (userHistory.length === 0) { box.innerHTML = '<p class="hint">No meals yet.</p>'; return; }
  let html = "";
  for (let h of userHistory.slice(0, 3)) {
    html += '<div class="history-item"><div><strong>' + h.foods + '</strong><small>' + h.mealType + ' • ' + h.dateString + '</small></div><span class="mono">' + h.cost + '/=</span></div>';
  }
  box.innerHTML = html;
}

// ---------- INIT ----------
document.addEventListener("DOMContentLoaded", function() {
  console.log("V2 App started. Foods:", (window.FOODS || []).length, "User:", userName);

  if (userName) showHome();
  else showWelcome();

  // Continue
  let continueBtn = document.getElementById("continue-btn");
  if (continueBtn) continueBtn.addEventListener("click", function() {
    let input = document.getElementById("user-name-input");
    let name = input.value.trim();
    if (!name) { showToast("Enter your name first"); input.focus(); return; }
    userName = name;
    selectedFoods = [];
    saveAll();
    showPantry();
  });
  // Enter key
  let nameInput = document.getElementById("user-name-input");
  if (nameInput) nameInput.addEventListener("keypress", function(e) { if (e.key === "Enter") document.getElementById("continue-btn").click(); });

  // Pantry Done / Skip
  let doneBtn = document.getElementById("done-btn");
  if (doneBtn) doneBtn.addEventListener("click", function() { saveAll(); showHome(); showToast("Sawa. Foods saved."); });
  let skipBtn = document.getElementById("skip-btn");
  if (skipBtn) skipBtn.addEventListener("click", function() { selectedFoods = []; saveAll(); showHome(); });

  // Pantry search
  let pantrySearch = document.getElementById("pantry-search");
  if (pantrySearch) pantrySearch.addEventListener("input", function() { renderPantryList(this.value); });

  // Category buttons
  let catBtns = document.querySelectorAll(".cat-btn");
  catBtns.forEach(btn => btn.addEventListener("click", function() {
    catBtns.forEach(b => b.classList.remove("active"));
    this.classList.add("active");
    pantryCat = this.getAttribute("data-cat");
    renderPantryList(document.getElementById("pantry-search").value);
  }));

  // Meal buttons
  let mealBtns = document.querySelectorAll(".meal-btn");
  mealBtns.forEach(btn => btn.addEventListener("click", function() {
    mealBtns.forEach(b => b.classList.remove("active"));
    this.classList.add("active");
    selectedMeal = this.getAttribute("data-meal");
    if (selectedMeal === "Supper") {
      let box = document.getElementById("supper-info");
      if (box) {
        box.style.display = "block";
        let hunger = window.getHungerLevel ? window.getHungerLevel("13:00") : { level: "Hungry", message: "Eat a full meal." };
        box.innerHTML = '<div class="info-row"><span>' + hunger.level + '. ' + hunger.message + '</span></div>';
      }
    } else {
      let box = document.getElementById("supper-info");
      if (box) box.style.display = "none";
    }
  }));

  // Budget - text only
  let budgetInput = document.getElementById("budget-input");
  if (budgetInput) budgetInput.addEventListener("input", function() { this.value = this.value.replace(/[^0-9]/g, ""); });

  // Dashboard open / close
  let dashBtn = document.getElementById("dashboard-btn");
  if (dashBtn) dashBtn.addEventListener("click", function() { showDashboard(); });
  let preview = document.getElementById("dashboard-preview");
  if (preview) preview.addEventListener("click", function() { showDashboard(); });
  let backBtn = document.getElementById("dashboard-back-btn");
  if (backBtn) backBtn.addEventListener("click", function() { showHome(); });
  let dashDone = document.getElementById("dashboard-done-btn");
  if (dashDone) dashDone.addEventListener("click", function() { saveAll(); showHome(); showToast("Store saved."); });

  // Dashboard search
  let dashSearch = document.getElementById("dashboard-search");
  if (dashSearch) dashSearch.addEventListener("input", function() { renderDashboard(); });

  // Find meal
  let findBtn = document.getElementById("find-meal-btn");
  if (findBtn) findBtn.addEventListener("click", findMeal);
});