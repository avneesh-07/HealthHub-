

const beginnerPlan = {
  Monday: "10 min Warm-up + 15 min Walk",
  Tuesday: "15 Squats + 10 Push-ups + 10 Sit-ups",
  Wednesday: "Rest Day 😴",
  Thursday: "15 Lunges + 10 Burpees",
  Friday: "10 min Jog + 10 Stretching",
  Saturday: "Home Dance Workout (YouTube)",
  Sunday: "Yoga & Breathing"
};

const advancedPlan = {
  Monday: "HIIT 20 min + 30 Push-ups",
  Tuesday: "40 Squats + 20 Lunges + 10 Pull-ups",
  Wednesday: "15 min Run + Abs Circuit",
  Thursday: "Upper Body Strength (YouTube)",
  Friday: "Cardio Blast + Planks (2 min)",
  Saturday: "Full Body Workout (Resistance)",
  Sunday: "Advanced Yoga + Meditation"
};

let isAdvanced = false;

function loadWorkout(plan) {
  const tbody = document.getElementById("planBody");
  tbody.innerHTML = "";

  for (let day in plan) {
    let row = `<tr><td>${day}</td><td>${plan[day]}</td></tr>`;
    tbody.innerHTML += row;
  }
}

document.getElementById("togglePlan").addEventListener("click", () => {
  isAdvanced = !isAdvanced;
  loadWorkout(isAdvanced ? advancedPlan : beginnerPlan);
  document.getElementById("togglePlan").textContent = isAdvanced
    ? "Switch to Beginner Plan"
    : "Switch to Advanced Plan";
});

window.onload = () => {
  loadWorkout(beginnerPlan);
};
