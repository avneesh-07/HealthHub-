let waterCount = parseInt(localStorage.getItem("waterCount")) || 0;

function updateWaterDisplay() {
  document.getElementById("water-count").textContent = `${waterCount} / 8 glasses`;
}

function addGlass() {
  if (waterCount < 8) {
    waterCount++;
    localStorage.setItem("waterCount", waterCount);
    updateWaterDisplay();
  } else {
    alert("You’ve already had 8 glasses today! 🥳");
  }
}

function resetWater() {
  waterCount = 0;
  localStorage.setItem("waterCount", waterCount);
  updateWaterDisplay();
}

function saveGoals() {
  const weight = document.getElementById("targetWeight").value;
  const steps = document.getElementById("dailySteps").value;

  if (!weight || !steps) {
    alert("Please fill in both fields.");
    return;
  }

  localStorage.setItem("targetWeight", weight);
  localStorage.setItem("dailySteps", steps);

  document.getElementById("saved-goals").textContent = 
    `🎯 Your target is ${weight} kg and ${steps} steps per day.`;
}

function loadGoals() {
  const weight = localStorage.getItem("targetWeight");
  const steps = localStorage.getItem("dailySteps");

  if (weight && steps) {
    document.getElementById("saved-goals").textContent = 
      `🎯 Your target is ${weight} kg and ${steps} steps per day.`;
  }
}

window.onload = () => {
  updateWaterDisplay();
  loadGoals();
};
