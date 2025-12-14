const app = document.getElementById("app");
const greeting = document.getElementById("greeting");
const subGreeting = document.getElementById("subGreeting");
const quote = document.getElementById("quote");

const themes = {
  morning: "https://images.unsplash.com/photo-1501785888041-af3ef285b470?w=1400",
  midday: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?w=1400",
  evening: "https://images.unsplash.com/photo-1500534314209-a25ddb2bd429?w=1400",
  night: "https://images.unsplash.com/photo-1502082553048-f009c37129b9?w=1400"
};

const quotes = [
  "Your pace is allowed to be your own.",
  "One step is enough.",
  "You are not behind.",
  "Rest is part of progress."
];

function getTheme() {
  const h = new Date().getHours();
  if (h >= 5 && h < 12) return "morning";
  if (h < 17) return "midday";
  if (h < 21) return "evening";
  return "night";
}

function speak(text) {
  if (!window.speechSynthesis) return;
  if (localStorage.getItem("voice") !== "true") return;
  speechSynthesis.speak(new SpeechSynthesisUtterance(text));
}

const theme = getTheme();
app.style.backgroundImage = `url('${themes[theme]}')`;
quote.textContent = quotes[Math.floor(Math.random() * quotes.length)];

let voiceText = "";

if (theme === "morning") {
  greeting.textContent = "Good morning.";
  subGreeting.textContent = "Let’s take today one step at a time.";
  voiceText = "Good morning. Let’s take today one step at a time.";
} else if (theme === "midday") {
  greeting.textContent = "Take a breath.";
  subGreeting.textContent = "Focus on what matters most.";
} else if (theme === "evening") {
  greeting.textContent = "Good evening.";
  subGreeting.textContent = "You’ve done enough for today.";
} else {
  greeting.textContent = "It’s okay to rest.";
  subGreeting.textContent = "Tomorrow will come.";
}

document.getElementById("startDayBtn").onclick = () => speak(voiceText);

const hour = new Date().getHours();
document.getElementById("dayProgress").style.width = (hour / 24 * 100) + "%";

// SETTINGS
document.getElementById("settingsBtn").onclick = () =>
  document.getElementById("settings").classList.remove("hidden");

document.getElementById("closeSettings").onclick = () =>
  document.getElementById("settings").classList.add("hidden");

document.getElementById("voiceToggle").onchange = e =>
  localStorage.setItem("voice", e.target.checked);

document.getElementById("notifyToggle").onchange = e => {
  if (e.target.checked) Notification.requestPermission();
};

function subscribe(tier) {
  fetch("/api/subscribe", {
    method: "POST",
    headers: {"Content-Type": "application/json"},
    body: JSON.stringify({tier})
  });
}

function cancel() {
  fetch("/api/cancel", {method: "POST"});
}
