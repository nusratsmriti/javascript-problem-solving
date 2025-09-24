const posNegZeroInput = document.getElementById("posNegZeroInput");
const posNegZeroBtn = document.getElementById("posNegZeroBtn");
const posNegZeroOutput = document.getElementById("posNegZeroOutput");

// Enable button only if input is not empty
posNegZeroInput.addEventListener("input", () => {
  const value = posNegZeroInput.value.trim();
  if (value === "" || isNaN(value)) {
    posNegZeroBtn.disabled = true;
    posNegZeroBtn.classList.remove("bg-green-400");
  } else {
    posNegZeroBtn.disabled = false;
    posNegZeroBtn.classList.add("bg-green-400");
  }

  // Reset output while typing
  posNegZeroOutput.className = "text-center text-lg font-semibold";
});

// Click event
posNegZeroBtn.addEventListener("click", () => {
  const num = parseFloat(posNegZeroInput.value);
  let resultText = "";

  if (num > 0) {
    resultText = "The number is Positive.";
  } else if (num < 0) {
    resultText = "The number is Negative.";
  } else {
    resultText = "The number is Zero.";
  }

  posNegZeroOutput.innerText = resultText;
  posNegZeroOutput.className =
    "text-black font-bold bg-blue-400 rounded-lg p-1 mt-2 text-center";

  // Reset input and button
  posNegZeroInput.value = "";
  posNegZeroBtn.disabled = true;
  posNegZeroBtn.classList.remove("bg-green-400");
  posNegZeroInput.focus();
});
