const num1Input = document.getElementById("num1Input");
const num2Input = document.getElementById("num2Input");
const num3Input = document.getElementById("num3Input");
const largestThreeBtn = document.getElementById("largestThreeBtn");
const largestThreeOutput = document.getElementById("largestThreeOutput");

function checkThreeInputs() {
  if (
    num1Input.value.trim() === "" ||
    isNaN(num1Input.value) ||
    num2Input.value.trim() === "" ||
    isNaN(num2Input.value) ||
    num3Input.value.trim() === "" ||
    isNaN(num3Input.value)
  ) {
    largestThreeBtn.disabled = true;
    largestThreeBtn.classList.remove("bg-green-400");
  } else {
    largestThreeBtn.disabled = false;
    largestThreeBtn.classList.add("bg-green-400");
  }
  largestThreeOutput.className = "text-center font-semibold";
}

num1Input.addEventListener("input", checkThreeInputs);
num2Input.addEventListener("input", checkThreeInputs);
num3Input.addEventListener("input", checkThreeInputs);

largestThreeBtn.addEventListener("click", () => {
  const a = parseFloat(num1Input.value);
  const b = parseFloat(num2Input.value);
  const c = parseFloat(num3Input.value);

  const largest = Math.max(a, b, c);
  largestThreeOutput.innerText = `The largest number is: ${largest}`;
  largestThreeOutput.className =
    "text-black font-bold bg-blue-400 rounded-lg p-1 mt-2 text-center";

  num1Input.value = num2Input.value = num3Input.value = "";
  largestThreeBtn.disabled = true;
  largestThreeBtn.classList.remove("bg-green-400");
  num1Input.focus();
});
