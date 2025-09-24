const n1Input = document.getElementById("n1Input");
const n2Input = document.getElementById("n2Input");
const n3Input = document.getElementById("n3Input");
const n4Input = document.getElementById("n4Input");
const smallestFourBtn = document.getElementById("smallestFourBtn");
const smallestFourOutput = document.getElementById("smallestFourOutput");

function checkFourInputs() {
  if (
    n1Input.value.trim() === "" ||
    isNaN(n1Input.value) ||
    n2Input.value.trim() === "" ||
    isNaN(n2Input.value) ||
    n3Input.value.trim() === "" ||
    isNaN(n3Input.value) ||
    n4Input.value.trim() === "" ||
    isNaN(n4Input.value)
  ) {
    smallestFourBtn.disabled = true;
    smallestFourBtn.classList.remove("bg-green-400");
  } else {
    smallestFourBtn.disabled = false;
    smallestFourBtn.classList.add("bg-green-400");
  }
  smallestFourOutput.className = "text-center font-semibold";
}

n1Input.addEventListener("input", checkFourInputs);
n2Input.addEventListener("input", checkFourInputs);
n3Input.addEventListener("input", checkFourInputs);
n4Input.addEventListener("input", checkFourInputs);

smallestFourBtn.addEventListener("click", () => {
  const numbers = [
    parseFloat(n1Input.value),
    parseFloat(n2Input.value),
    parseFloat(n3Input.value),
    parseFloat(n4Input.value),
  ];

  const smallest = Math.min(...numbers);
  smallestFourOutput.innerText = `The smallest number is: ${smallest}`;
  smallestFourOutput.className =
    "text-black font-bold bg-blue-400 rounded-lg p-1 mt-2 text-center";

  // Clear inputs and reset button
  n1Input.value = "";
  n2Input.value = "";
  n3Input.value = "";
  n4Input.value = "";
  smallestFourBtn.disabled = true;
  smallestFourBtn.classList.remove("bg-green-400");
  n1Input.focus();
});
