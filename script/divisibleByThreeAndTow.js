const divisibleInput = document.getElementById("divisibleInput");
const divisibleBtn = document.getElementById("divisibleBtn");
const divisibleOutput = document.getElementById("divisibleOutput");

divisibleInput.addEventListener("input", () => {
  const val = divisibleInput.value.trim();
  if (val === "" || isNaN(val)) {
    divisibleBtn.disabled = true;
    divisibleBtn.classList.remove("bg-green-400");
  } else {
    divisibleBtn.disabled = false;
    divisibleBtn.classList.add("bg-green-400");
  }
  divisibleOutput.className = "text-center font-semibold";
});

divisibleBtn.addEventListener("click", () => {
  const num = parseInt(divisibleInput.value);
  let result =
    num % 2 === 0 && num % 3 === 0
      ? `${num} is divisible by both 2 and 3.`
      : `${num} is NOT divisible by both 2 and 3.`;
  divisibleOutput.innerText = result;
  divisibleOutput.className =
    "text-black font-bold bg-blue-400 rounded-lg p-1 mt-2 text-center";

  divisibleInput.value = "";
  divisibleBtn.disabled = true;
  divisibleBtn.classList.remove("bg-green-400");
  divisibleInput.focus();
});
