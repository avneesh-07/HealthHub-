function calculateBMI() {
  const weight = parseFloat(document.getElementById("weight").value);
  const height = parseFloat(document.getElementById("height").value) / 100;

  if (!weight || !height) {
    document.getElementById("bmi-result").innerHTML = "<p>Please enter valid numbers.</p>";
    return;
  }

  const bmi = (weight / (height * height)).toFixed(2);
  let status = "";

  if (bmi < 18.5) {
    status = "Underweight 😟";
  } else if (bmi >= 18.5 && bmi <= 24.9) {
    status = "Normal 💪";
  } else if (bmi >= 25 && bmi <= 29.9) {
    status = "Overweight 😬";
  } else {
    status = "Obese ⚠️";
  }

  document.getElementById("bmi-result").innerHTML = `
    <p>Your BMI is <strong>${bmi}</strong></p>
    <p>Status: <strong>${status}</strong></p>
  `;
}
