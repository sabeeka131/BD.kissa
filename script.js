
/* =================================
   1. BIRTHDAY CAKE
================================= */

const ageInput = document.getElementById("ageInput");
const createCakeButton = document.getElementById("createCakeButton");
const candlesContainer = document.getElementById("candles");
const blowButton = document.getElementById("blowButton");
const candleMessage = document.getElementById("candleMessage");
const ageMessage = document.getElementById("ageMessage");
const celebrationMessage = document.getElementById("celebrationMessage");
const celebrateAgainButton = document.getElementById("celebrateAgainButton");
const partyEffects = document.getElementById("partyEffects");

let candlesBlownOut = false;


// CREATE CANDLES BASED ON THE ENTERED AGE

function createCake() {
  if (!candlesContainer) return;

  const age = Number(ageInput.value);

  if (!Number.isInteger(age) || age < 1 || age > 100) {
    ageMessage.textContent =
      "Please enter an age 💗";
    return;
  }

  candlesContainer.innerHTML = "";

  for (let i = 1; i <= age; i++) {
    const candle = document.createElement("div");
    candle.className = "candle";

    const flame = document.createElement("div");
    flame.className = "flame";

    const number = document.createElement("span");
    number.className = "candle-number";
    number.textContent = i;

    candle.appendChild(flame);
    candle.appendChild(number);

    candlesContainer.appendChild(candle);
  }

  candlesBlownOut = false;

  ageMessage.textContent =
    "Your cake has " + age + " candles";

  candleMessage.textContent =
    "💗";

  celebrationMessage.hidden = true;

  blowButton.disabled = false;
  blowButton.textContent =
    "PRESS HERE TO BLOW DA CANDLESSSSSSSSS";

  partyEffects.innerHTML = "";
}


// BLOW OUT THE CANDLES

function blowCandles() {
  if (!candlesContainer || candlesBlownOut) return;

  candlesBlownOut = true;

  const flames = document.querySelectorAll(".flame");

  flames.forEach(function(flame) {
    flame.remove();
  });

  candleMessage.textContent =
    "YAYIIEEEEEEE";

  blowButton.disabled = true;
  blowButton.textContent = "The candles r out ♡";

  celebrationMessage.hidden = false;

  startParty();
}


// =================================
// 2. CONFETTI
// =================================

function createConfetti() {
  if (!partyEffects) return;

  const symbols = [
    "💗", "💕", "✨", "⭐", "🎀",
    "🍓", "🌸", "🎊", "💖", "🎉"
  ];

  for (let i = 0; i < 100; i++) {
    const piece = document.createElement("span");

    piece.className = "confetti-piece";

    piece.textContent =
      symbols[Math.floor(Math.random() * symbols.length)];

    piece.style.left = Math.random() * 100 + "%";

    piece.style.setProperty(
      "--duration",
      (2 + Math.random() * 3) + "s"
    );

    piece.style.setProperty(
      "--delay",
      Math.random() * 1.5 + "s"
    );

    piece.style.setProperty(
      "--size",
      (12 + Math.random() * 18) + "px"
    );

    partyEffects.appendChild(piece);
  }
}


// =================================
// 3. PARTY POPPERS
// =================================

function createPartyPoppers() {
  if (!partyEffects) return;

  const positions = [5, 25, 50, 75, 95];

  positions.forEach(function(position) {
    const popper = document.createElement("span");

    popper.className = "party-popper";
    popper.textContent = "🎉";
    popper.style.left = position + "%";

    partyEffects.appendChild(popper);
  });
}


// START THE CELEBRATION

function startParty() {
  if (!partyEffects) return;

  partyEffects.innerHTML = "";

  createConfetti();
  createPartyPoppers();

  setTimeout(function() {
    partyEffects.innerHTML = "";
  }, 7000);
}


// =================================
// 4. CELEBRATE AGAIN
// =================================

function celebrateAgain() {
  if (!candlesContainer) return;

  createCake();

  candleMessage.textContent =
    "The candles are back! Make another wish! 💗";

  celebrationMessage.hidden = true;
}


// CONNECT THE CAKE BUTTONS

if (createCakeButton) {
  createCakeButton.addEventListener("click", createCake);
}

if (blowButton) {
  blowButton.addEventListener("click", blowCandles);
}

if (celebrateAgainButton) {
  celebrateAgainButton.addEventListener("click", celebrateAgain);
}


// MAKE THE FIRST CAKE AUTOMATICALLY

if (candlesContainer) {
  createCake();
}


// =================================
// 5. FINAL GIFT
// =================================

const giftButton = document.getElementById("gift");
const giftMessage = document.getElementById("gift-message");

if (giftButton && giftMessage) {
  giftButton.addEventListener("click", function() {
    giftMessage.hidden = false;
    giftButton.textContent = "🎁✨";
    giftButton.setAttribute("aria-expanded", "true");
  });
}
