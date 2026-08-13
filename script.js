// Demo values for the first deployment.
// Later, these values can be connected to the live WinGo bot/API.
const data = {
  serial: "20260813100011040",
  previous: "BIG",
  predictionSerial: "20260813100011041",
  prediction: "NO BET"
};

document.getElementById("serial").textContent = data.serial;
document.getElementById("previous").textContent = data.previous;
document.getElementById("predictionSerial").textContent = data.predictionSerial;
document.getElementById("prediction").textContent = data.prediction;
