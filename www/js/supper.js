// ============================================================
// COMRADE MEAL AI - SUPPER INTELLIGENCE (supper.js)
// Learns your supper time + Sends offline alarm
// 100% Offline - No Server
// ============================================================

// ---------- 1. DEFAULT SETTINGS ----------
const DEFAULT_SUPPER = {
  userName: "",
  supperTime: "19:30", // First time default - user can change
  supperHistory: [], // e.g. ["19:45", "19:50", "19:40"]
  lastEatenSupper: null,
  streakDays: 0,
  lastReminderSent: null,
  notificationsOn: true
};

// ---------- 2. LOAD / SAVE SUPPER DATA ----------
function loadSupperData() {
  let data = localStorage.getItem("comrade_supper");
  if (!data) {
    return { ...DEFAULT_SUPPER };
  }
  return JSON.parse(data);
}

function saveSupperData(data) {
  localStorage.setItem("comrade_supper", JSON.stringify(data));
}

// ---------- 3. LEARN YOUR REAL SUPPER TIME ----------
function recordSupperEaten(actualTime) {
  // actualTime = "19:45" - when user actually opened app and cooked
  let data = loadSupperData();
  data.supperHistory.push(actualTime);
  data.lastEatenSupper = actualTime;

  // Keep only last 7 days
  if (data.supperHistory.length > 7) {
    data.supperHistory = data.supperHistory.slice(-7);
  }

  // Learn: Calculate average time
  let learnedTime = calculateAverageTime(data.supperHistory);

  // If learned time is different by more than 10 minutes, update
  if (learnedTime !== data.supperTime) {
    let oldTime = data.supperTime;
    data.supperTime = learnedTime;
    saveSupperData(data);
    return {
      updated: true,
      oldTime: oldTime,
      newTime: learnedTime,
      message: `Mainer, I noticed you actually eat supper around ${learnedTime}, not ${oldTime}. I have updated your supper time to ${learnedTime}.`
    };
  }

  saveSupperData(data);
  return { updated: false, newTime: data.supperTime };
}

function calculateAverageTime(times) {
  // times = ["19:30", "19:45", "20:00"]
  let totalMinutes = 0;
  for (let t of times) {
    let parts = t.split(":");
    totalMinutes += parseInt(parts[0]) * 60 + parseInt(parts[1]);
  }
  let avg = Math.round(totalMinutes / times.length);
  let h = Math.floor(avg / 60);
  let m = avg % 60;
  return `${String(h).padStart(2, "0")}:${String(m).padStart(2, "0")}`;
}

// ---------- 4. SET SUPPER TIME MANUALLY ----------
function setSupperTime(newTime, userName) {
  let data = loadSupperData();
  data.supperTime = newTime;
  data.userName = userName;
  saveSupperData(data);
  // Re-schedule alarm
  scheduleSupperAlarm(newTime, userName);
  return `Sawa ${userName}, your supper time is now ${newTime}. I will remind you 15 minutes before.`;
}

// ---------- 5. SCHEDULE ALARM - OFFLINE NOTIFICATION ----------
async function scheduleSupperAlarm(supperTime, userName) {
  let data = loadSupperData();
  if (!data.notificationsOn) return;

  // Calculate reminder time = 15 mins before supper
  let parts = supperTime.split(":");
  let supperMinutes = parseInt(parts[0]) * 60 + parseInt(parts[1]);
  let reminderMinutes = supperMinutes - 15;
  let reminderHour = Math.floor(reminderMinutes / 60);
  let reminderMin = reminderMinutes % 60;

  let reminderTime = `${String(reminderHour).padStart(2, "0")}:${String(reminderMin).padStart(2, "0")}`;

  // Try Capacitor Local Notifications (for real APK)
  try {
    if (window.Capacitor && window.Capacitor.Plugins && window.Capacitor.Plugins.LocalNotifications) {
      // Cancel old
      await window.Capacitor.Plugins.LocalNotifications.cancel({ notifications: [{ id: 1 }, { id: 2 }] });

      // Notification 1: Prepare
      await window.Capacitor.Plugins.LocalNotifications.schedule({
        notifications: [
          {
            title: `Time to prepare, ${userName}!`,
            body: `Your supper time is ${supperTime}. Start cooking now so food is ready on time.`,
            id: 1,
            schedule: { on: { hour: reminderHour, minute: reminderMin }, repeats: true, allowWhileIdle: true },
            sound: "default",
            smallIcon: "ic_launcher"
          },
          {
            title: `${userName}, time to eat!`,
            body: `Don't skip supper. Your food is ready. Come and eat now, you have class tomorrow.`,
            id: 2,
            schedule: { on: { hour: parseInt(parts[0]), minute: parseInt(parts[1]) }, repeats: true, allowWhileIdle: true },
            sound: "default",
            smallIcon: "ic_launcher"
          }
        ]
      });
      return `Alarm set for ${reminderTime} and ${supperTime}`;
    }
  } catch (e) {
    console.log("LocalNotifications not available, using in-app timer");
  }

  // Fallback: In-app timer for web testing
  scheduleInAppReminder(supperTime, userName);
  return `Alarm set (in-app mode) for ${reminderTime}`;
}

// Fallback for testing in browser
function scheduleInAppReminder(supperTime, userName) {
  // Check every minute if it's time
  setInterval(() => {
    let now = new Date();
    let nowStr = `${String(now.getHours()).padStart(2, "0")}:${String(now.getMinutes()).padStart(2, "0")}`;
    let data = loadSupperData();

    // Prepare reminder = 15 mins before
    let parts = supperTime.split(":");
    let supperMins = parseInt(parts[0]) * 60 + parseInt(parts[1]);
    let prepareMins = supperMins - 15;
    let prepareTime = `${String(Math.floor(prepareMins / 60)).padStart(2, "0")}:${String(prepareMins % 60).padStart(2, "0")}`;

    if (nowStr === prepareTime && data.lastReminderSent !== nowStr + "-prepare") {
      data.lastReminderSent = nowStr + "-prepare";
      saveSupperData(data);
      showInAppNotification(`Time to prepare, ${userName}!`, `Your supper is at ${supperTime}. Start cooking now.`);
    }

    if (nowStr === supperTime && data.lastReminderSent !== nowStr + "-eat") {
      data.lastReminderSent = nowStr + "-eat";
      saveSupperData(data);
      showInAppNotification(`${userName}, time to eat!`, `Don't skip supper. Time to eat now.`);
    }
  }, 60000); // Check every 1 minute
}

function showInAppNotification(title, body) {
  // Show as a popup inside app
  if (typeof showToast === "function") {
    showToast(title + " - " + body);
  } else {
    alert(title + "\n" + body);
  }
  // Also try browser notification if allowed
  if ("Notification" in window && Notification.permission === "granted") {
    new Notification(title, { body: body });
  }
}

// ---------- 6. STREAK - MOTIVATION ----------
function updateStreak() {
  let data = loadSupperData();
  let today = new Date().toDateString();

  if (data.lastEatenSupperDate === today) return data.streakDays;

  let yesterday = new Date();
  yesterday.setDate(yesterday.getDate() - 1);
  let yesterdayStr = yesterday.toDateString();

  if (data.lastEatenSupperDate === yesterdayStr) {
    data.streakDays += 1;
  } else {
    data.streakDays = 1;
  }
  data.lastEatenSupperDate = today;
  saveSupperData(data);
  return data.streakDays;
}

function getStreakMessage(userName) {
  let data = loadSupperData();
  let streak = data.streakDays || 0;
  if (streak >= 7) return `${userName}, amazing! You have eaten supper ${streak} days in a row without skipping! You are a champion.`;
  if (streak >= 3) return `${userName}, you are on a ${streak}-day streak! Keep it up.`;
  if (streak === 1) return `${userName}, good, you ate supper today. Let's make it a streak tomorrow.`;
  return `${userName}, let's start your supper streak today.`;
}

// ---------- 7. HUNGER CHECK - SMART SUPPER ----------
function getHungerLevel(lastLunchTime) {
  // lastLunchTime = "13:00"
  let now = new Date();
  let nowMins = now.getHours() * 60 + now.getMinutes();
  let lunchParts = lastLunchTime ? lastLunchTime.split(":") : ["13", "00"];
  let lunchMins = parseInt(lunchParts[0]) * 60 + parseInt(lunchParts[1]);
  let diffHours = (nowMins - lunchMins) / 60;

  if (diffHours >= 7) return { level: "Very Hungry", message: "You last ate 7+ hours ago. You need a bigger portion now.", portion: "Large" };
  if (diffHours >= 5) return { level: "Hungry", message: "You are hungry. Eat a full meal.", portion: "Normal" };
  if (diffHours >= 3) return { level: "A bit hungry", message: "You are a bit hungry. A light meal is enough.", portion: "Small" };
  return { level: "Not too hungry", message: "You ate recently. Take something light.", portion: "Small" };
}

// ---------- 8. TURN NOTIFICATIONS ON / OFF ----------
function toggleNotifications(on) {
  let data = loadSupperData();
  data.notificationsOn = on;
  saveSupperData(data);
  return on ? "Notifications ON. I will remind you to eat." : "Notifications OFF. I will not disturb you.";
}