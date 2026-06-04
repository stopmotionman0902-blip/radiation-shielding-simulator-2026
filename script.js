const initialDoseInput = document.getElementById("initialDose");
const doseOutput = document.getElementById("doseOutput");

const thicknessInput = document.getElementById("thickness");
const thicknessOutput = document.getElementById("thicknessOutput");

const linearMuInput = document.getElementById("linearMu");
const resultDoseOutput = document.getElementById("resultDose");
const shieldingOutput = document.getElementById("shieldingOutput");

function calculateDose() {
  const initialDose = Number(initialDoseInput.value);
  const thickness = Number(thicknessInput.value);
  const linearMu = Number(linearMuInput.value);

  const resultDose = initialDose * Math.exp(-linearMu * thickness);
  const shielding = initialDose === 0 ? 0 : 1 - resultDose / initialDose;

  doseOutput.textContent = initialDoseInput.value;
  thicknessOutput.textContent = thicknessInput.value;
  resultDoseOutput.textContent = resultDose.toFixed(2);
  shieldingOutput.textContent = (shielding * 100).toFixed(2);
}

initialDoseInput.addEventListener("input", function () {
    calculateDose();
});

thicknessInput.addEventListener("input", function () {
    calculateDose();
});

linearMuInput.addEventListener("input", function () {
    calculateDose();
});

calculateDose();
