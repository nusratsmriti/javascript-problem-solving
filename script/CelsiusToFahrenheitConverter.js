const cToFInput = document.getElementById("cToFInput");
const cToFBtn = document.getElementById("cToFBtn");
const cToFOutput = document.getElementById("cToFOutput");

cToFInput.addEventListener("input", () => {
  const val = cToFInput.value.trim();
  if (val === "" || isNaN(val)) {
    cToFBtn.disabled = true;
    cToFBtn.classList.remove("bg-green-400");
  } else {
    cToFBtn.disabled = false;
    cToFBtn.classList.add("bg-green-400");
  }
  cToFOutput.className = "text-center font-semibold";
});

cToFBtn.addEventListener("click", () => {
  const celsius = parseFloat(cToFInput.value);
  const fahrenheit = (celsius * 9) / 5 + 32;
  cToFOutput.innerText = `${celsius}°C = ${fahrenheit.toFixed(2)}°F`;
  cToFOutput.className =
    "text-black font-bold bg-blue-400 rounded-lg p-1 mt-2 text-center";

  cToFInput.value = "";
  cToFBtn.disabled = true;
  cToFBtn.classList.remove("bg-green-400");
  cToFInput.focus();
});
