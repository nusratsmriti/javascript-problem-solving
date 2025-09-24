const firstNumberInput = document.getElementById("firstNumberInput");
const secondNumberInput = document.getElementById("secondNumberInput");
const compareBtn = document.getElementById("compareBtn");
const numberCheckerOutput = document.getElementById("numberCheckerOutput");

// Enable/disable button when both inputs have valid numbers
function checkInputs() {
  const num1 = firstNumberInput.value.trim();
  const num2 = secondNumberInput.value.trim();

  if (num1 === "" || num2 === "" || isNaN(num1) || isNaN(num2)) {
    compareBtn.disabled = true;
    compareBtn.classList.remove("bg-green-400");
  } else {
    compareBtn.disabled = false;
    compareBtn.classList.add("bg-green-400");
  }

  // Reset output style
  numberCheckerOutput.className = "text-center text-lg font-semibold";
}

firstNumberInput.addEventListener("input", checkInputs);
secondNumberInput.addEventListener("input", checkInputs);

// Compare numbers on button click
compareBtn.addEventListener("click", () => {
  const num1 = parseFloat(firstNumberInput.value);
  const num2 = parseFloat(secondNumberInput.value);

  let resultText = "";

  if (num1 > num2) {
    resultText = `First number (${num1}) is greater than second number (${num2}).`;
  } else if (num1 < num2) {
    resultText = `Second number (${num2}) is greater than first number (${num1}).`;
  } else {
    resultText = `Both numbers are equal (${num1}).`;
  }

  numberCheckerOutput.innerText = resultText;
  numberCheckerOutput.className =
    "text-black font-bold bg-blue-400 rounded-lg p-1 mt-2 text-center";

  // Reset inputs and button
  firstNumberInput.value = "";
  secondNumberInput.value = "";
  compareBtn.disabled = true;
  compareBtn.classList.remove("bg-green-400");
  firstNumberInput.focus();
});
