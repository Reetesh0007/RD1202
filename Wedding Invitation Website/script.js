const $ = (s) => document.querySelector(s);
const wedding = new Date("2027-02-12T16:30:00+05:30").getTime();
function countdown() {
  const remaining = Math.max(0, wedding - Date.now());
  const days = Math.floor(remaining / 86400000),
    hours = Math.floor(remaining / 3600000) % 24,
    minutes = Math.floor(remaining / 60000) % 60,
    seconds = Math.floor(remaining / 1000) % 60;
  [
    ["days", days],
    ["hours", hours],
    ["minutes", minutes],
    ["seconds", seconds],
  ].forEach(
    ([id, n]) => ($("#" + id).textContent = String(n).padStart(2, "0")),
  );
}
countdown();
setInterval(countdown, 1000);
$("#menu").addEventListener("click", () => {
  const opened = $("#links").classList.toggle("open");
  $("#menu").setAttribute("aria-expanded", opened);
});
document.querySelectorAll("#links a").forEach((a) =>
  a.addEventListener("click", () => {
    $("#links").classList.remove("open");
    $("#menu").setAttribute("aria-expanded", "false");
  }),
);
const themes = ["ruby", "marigold", "emerald", "sapphire"];
let current = Math.max(
  0,
  themes.indexOf(new URLSearchParams(location.search).get("theme")),
);
function setTheme() {
  document.body.dataset.theme = themes[current];
  $("#theme").title = "Theme: " + themes[current] + " (click to change)";
}
setTheme();
$("#theme").addEventListener("click", () => {
  current = (current + 1) % themes.length;
  setTheme();
});
$("#loadMap").addEventListener("click", () => {
  const f = document.createElement("iframe");
  f.title = "Map of B.S Farm House, Jattari";
  f.loading = "lazy";
  f.referrerPolicy = "no-referrer-when-downgrade";
  f.src =
    "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3522.309142510007!2d77.67484289999999!3d28.015025699999995!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39734fbb931541cb%3A0x997ae9b6ca536fd8!2sBS%20Resorts%20N%20Farms!5e0!3m2!1sen!2sin!4v1798608189935!5m2!1sen!2sin";
  $("#map").replaceChildren(f);
});


document.querySelectorAll(".photo").forEach((button) =>
  button.addEventListener("click", () => {
    const img = button.querySelector("img");
    $("#largePhoto").src = button.dataset.src;
    $("#largePhoto").alt = img.alt;
    $("#lightbox").showModal();
  }),
);
$("#closeLightbox").addEventListener("click", () => $("#lightbox").close());
$("#lightbox").addEventListener("click", (e) => {
  if (e.target === $("#lightbox")) $("#lightbox").close();
});
$("#share").addEventListener("click", async (e) => {
  e.preventDefault();
  const data = {
    title: "Ruby & Deepak Wedding Invitation",
    text: "Join us on 12 February 2027!",
    url: location.href,
  };
  if (navigator.share) {
    try {
      await navigator.share(data);
    } catch {}
  } else {
    const url =
      "https://wa.me/?text=" + encodeURIComponent(data.text + " " + data.url);
    window.open(url, "_blank", "noopener");
  }
});
let audioCtx = null,
  timer = null,
  notes = 0;
const music = $("#music");
music.addEventListener("click", async () => {
  if (timer) {
    clearInterval(timer);
    timer = null;
    if (audioCtx) await audioCtx.suspend();
    music.setAttribute("aria-pressed", "false");
    $("#musicLabel").textContent = "Music off";
    return;
  }
  try {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) throw Error("Audio unavailable");
    audioCtx ??= new AC();
    await audioCtx.resume();
    function tone() {
      if (audioCtx.state !== "running") return;
      const melody = [261.63, 329.63, 392, 523.25, 440, 392, 329.63, 293.66];
      const o = audioCtx.createOscillator(),
        g = audioCtx.createGain();
      o.type = "sine";
      o.frequency.value = melody[notes++ % melody.length];
      g.gain.setValueAtTime(0.0001, audioCtx.currentTime);
      g.gain.exponentialRampToValueAtTime(0.055, audioCtx.currentTime + 0.06);
      g.gain.exponentialRampToValueAtTime(0.0001, audioCtx.currentTime + 0.48);
      o.connect(g).connect(audioCtx.destination);
      o.start();
      o.stop(audioCtx.currentTime + 0.5);
    }
    tone();
    timer = setInterval(tone, 560);
    music.setAttribute("aria-pressed", "true");
    $("#musicLabel").textContent = "Music on";
  } catch {
    $("#musicLabel").textContent = "Audio unavailable";
  }
});




const musicBtn = document.getElementById("music");
const musicLabel = document.getElementById("musicLabel");
const backgroundMusic = document.getElementById("backgroundMusic");

backgroundMusic.volume = 0.5;

musicBtn.addEventListener("click", async () => {
    if (backgroundMusic.paused) {
        try {
            await backgroundMusic.play();
            musicLabel.textContent = "Music on";
            musicBtn.setAttribute("aria-pressed", "true");
        } catch (error) {
            console.error("Audio playback failed:", error);
        }
    } else {
        backgroundMusic.pause();
        musicLabel.textContent = "Music off";
        musicBtn.setAttribute("aria-pressed", "false");
    }
});