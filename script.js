let step = 0;

function nextStep() {
  step++;
  const screen = document.getElementById("screen");

  // STEP 1 - Happy Birthday
  if (step === 1) {
    screen.innerHTML = `
      <h1>Happy Birthday My dear Sir 🎉</h1>
      <button onclick="nextStep()">Next</button>
    `;
  }

  // STEP 2 - Special Day
  else if (step === 2) {
    screen.innerHTML = `
      <h1>It's your special day 🎁</h1>
      <button onclick="nextStep()">Next</button>
    `;
  }

  // STEP 3 - Surprise
  else if (step === 3) {
    screen.innerHTML = `
      <h1>Ready for your surprise? 🎁</h1>
      <button onclick="nextStep()">Let's Go</button>
    `;
  }
  // STEP 4 - Stage + Turn ON Lights button
else if (step === 4) {
  screen.innerHTML = `
    <h1>The Stage is Set... 💡</h1>
    <button onclick="nextStep()">Turn On Lights</button>
  `;
}

// STEP 5 - Lights ON (ladi jalti hui)
else if (step === 5) {

  // Add lights row
  let bulbs = "";
  for (let i = 0; i < 20; i++) {
    bulbs += `<div class="bulb"></div>`;
  }

  screen.innerHTML = `
    <div class="lights-row">
      ${bulbs}
    </div>
    <h1>Lights On ✨</h1>
    <button onclick="nextStep()">Play Music</button>
  `;

  // Turn bulbs ON (animation)
  setTimeout(() => {
    document.querySelectorAll(".bulb").forEach(b => {
      b.classList.add("on");
    });
  }, 200);
}

  // STEP 5 - Lights
  else if (step === 4) {
    document.body.classList.add("lights");

    screen.innerHTML = `
      <h1>The Stage is Set... 💡</h1>
      <button onclick="nextStep()">Play Music</button>
    `;
  }

  // STEP 6 - Music
  
  else if (step === 5) {

  const music = document.getElementById("music");

  music.play().then(() => {
    console.log("Music started");
  }).catch((e) => {
    console.log("Error:", e);
  });

  screen.innerHTML = `
    <h1>Music makes it better 🎵</h1>
    <button onclick="nextStep()">Fly Balloons</button>
  `;
}

  // STEP 7 - Balloons 🎈
  else if (step === 6) {

    let balloons = "";

    for (let i = 0; i < 15; i++) {
      let left = Math.random() * 100;
      let duration = 5 + Math.random() * 5;

      balloons += `
        <div class="balloon"
        style="
          left:${left}%;
          animation-duration:${duration}s;
          background:hsl(${Math.random()*360},70%,60%);
        ">
        </div>
      `;
    }

    screen.innerHTML = `
      <h1>Let the colors fly 🎈</h1>
      <button onclick="nextStep()">Next</button>
      ${balloons}
    `;
  }

  // STEP 8 - Message ❤️
  else if (step === 7) {
    screen.innerHTML = `
      <div class="card">
        <h2>My Dearest sir  ❤️</h2>
        <p>
          Carbon' सी बेहतरीन है आपकी पहचान,
'Gold' की तरह चमकती रहे आपकी मुस्कान।
केमिस्ट्री को इतना आसान बनाने के लिए शुक्रिया,
खुशियों से भरा हो आपका ये खास दिन और आसमान!
many many happy returns of the day sir  🎁🎈
        </p>
        <button onclick="nextStep()"> your memories</button>
      </div>
    `;
  }

  // STEP 9 - Gallery 📸
  else if (step === 8) {
    screen.innerHTML = `
      <h2>Moments in Time 📸</h2>
      <div class="gallery">
        <img src="ph1.jpeg">
        <img src="ph2.jpeg">
        <img src="ph3.jpeg">
        <img src="ph4.jpeg">
        <img src="ph5.jpeg">
        <img src="ph6.jpeg">
      </div>
    `;
  }
}