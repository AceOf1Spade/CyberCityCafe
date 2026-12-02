/*
  CYBER CITY CAFE — WEBSITE CONCEPT

  Designed & developed by Spade
  AceOfEntertainment

  If you found this, you were looking a little closer.
  — Spade
*/

"use strict";

// =========================
// SPADE DEVELOPER EASTER EGG
// =========================

console.log(
  "%c♠ SPADE",
  [
    "color: #ff45ac",
    "font-size: 30px",
    "font-weight: bold",
    "letter-spacing: 5px",
    "padding: 12px 0"
  ].join(";")
);

console.log(
  "%cYou found the developer entrance.",
  "color: #c2a7f1; font-size: 13px;"
);

console.log(
  "%cDesigned & developed by Spade / AceOfEntertainment",
  "color: #8be2e5; font-size: 11px;"
);

console.log(
  "%cIf you're checking the code, respect. — Spade",
  "color: #969aae; font-style: italic;"
);

// =========================
// SCREEN NAMES
// =========================

const screenLabels = {
  city: "01 / THE CAFE",
  coffee: "02 / MENU",
  music: "03 / EVENTS",
  visit: "04 / VISIT"
};

const screens = document.querySelectorAll(".screen");
const tabs = document.querySelectorAll('[role="tab"]');
const tabList = document.querySelector('[role="tablist"]');
const locationLabel = document.getElementById("where");

// =========================
// SWITCH SCREENS
// =========================

function selectScreen(
  requestedScreen,
  { focusTab = false, updateUrl = true } = {}
) {
  // Only accept screen names defined above.
  const validScreen = Object.prototype.hasOwnProperty.call(
    screenLabels,
    requestedScreen
  );

  const screenId = validScreen ? requestedScreen : "city";

  // Show the selected screen.
  screens.forEach((screen) => {
    const active = screen.id === screenId;

    screen.hidden = !active;
    screen.classList.toggle("active", active);
  });

  // Update the selected navigation tab.
  tabs.forEach((tab) => {
    const active = tab.dataset.screen === screenId;

    tab.classList.toggle("active", active);
    tab.setAttribute("aria-selected", String(active));

    // Arrow keys move between tabs.
    // The Tab key enters at the selected tab.
    tab.tabIndex = active ? 0 : -1;
  });

  // Update the bottom status label.
  if (locationLabel) {
    locationLabel.textContent = screenLabels[screenId];
  }

  // Keep a direct link to the current screen.
  if (updateUrl) {
    const nextHash = "#" + screenId;

    if (window.location.hash !== nextHash) {
      try {
        window.history.replaceState(null, "", nextHash);
      } catch {
        // Screen switching still works if a local
        // file preview restricts history updates.
      }
    }
  }

  // Focus the selected tab when using the keyboard.
  if (focusTab) {
    const selectedTab = document.getElementById(
      "tab-" + screenId
    );

    selectedTab?.focus();
  }
}

// =========================
// CLICKABLE NAVIGATION
// =========================

// Connect the tabs, city markers, and noticeboard buttons.
document.querySelectorAll("[data-screen]").forEach((button) => {
  button.addEventListener("click", () => {
    selectScreen(button.dataset.screen);
  });
});

// Clicking the logo returns to the café screen.
const homeLink = document.querySelector(".identity");

homeLink?.addEventListener("click", (event) => {
  event.preventDefault();

  selectScreen("city");
});

// =========================
// KEYBOARD NAVIGATION
// =========================

tabList?.addEventListener("keydown", (event) => {
  const navigationKeys = [
    "ArrowRight",
    "ArrowDown",
    "ArrowLeft",
    "ArrowUp",
    "Home",
    "End"
  ];

  if (!navigationKeys.includes(event.key)) {
    return;
  }

  const currentTab = event.target.closest('[role="tab"]');

  if (!currentTab) {
    return;
  }

  event.preventDefault();

  const screenIds = Object.keys(screenLabels);
  let index = screenIds.indexOf(currentTab.dataset.screen);

  switch (event.key) {
    case "Home":
      index = 0;
      break;

    case "End":
      index = screenIds.length - 1;
      break;

    case "ArrowRight":
    case "ArrowDown":
      index = (index + 1) % screenIds.length;
      break;

    case "ArrowLeft":
    case "ArrowUp":
      index = (
        index - 1 + screenIds.length
      ) % screenIds.length;
      break;
  }

  selectScreen(screenIds[index], {
    focusTab: true
  });
});

// =========================
// SAN ANTONIO TIME & HOURS
// =========================

const cafeTimeZone = "America/Chicago";

const timeFormatter = new Intl.DateTimeFormat("en-US", {
  timeZone: cafeTimeZone,
  hour: "2-digit",
  minute: "2-digit",
  hourCycle: "h23"
});

const dayFormatter = new Intl.DateTimeFormat("en-US", {
  timeZone: cafeTimeZone,
  weekday: "long"
});

const clockElement = document.getElementById("clock");
const weekdayElement = document.getElementById("weekday");
const hoursElement = document.getElementById("today-hours");

function updateClock() {
  const now = new Date();

  const localTime = timeFormatter.format(now);
  const localDay = dayFormatter.format(now);

  if (clockElement) {
    clockElement.textContent = localTime + " / SATX";
  }

  if (weekdayElement) {
    weekdayElement.textContent = localDay.toUpperCase();
  }

  const weekend = (
    localDay === "Saturday" ||
    localDay === "Sunday"
  );

  // Regular hours only.
  // Holiday and event changes are not calculated here.
  if (hoursElement) {
    hoursElement.textContent = weekend
      ? "7AM – 8PM"
      : "6AM – 8PM";
  }
}

// =========================
// INITIALIZE
// =========================

updateClock();

// Refresh the clock every minute.
window.setInterval(updateClock, 60000);

// Refresh immediately when returning to the page on a phone.
document.addEventListener("visibilitychange", () => {
  if (!document.hidden) {
    updateClock();
  }
});

// Open the screen named in the URL.
// Example: index.html#music
selectScreen(window.location.hash.slice(1));

// Handle direct changes to the URL's screen name.
window.addEventListener("hashchange", () => {
  selectScreen(window.location.hash.slice(1), {
    updateUrl: false
  });
});