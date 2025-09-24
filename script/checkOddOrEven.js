const inputFieldElements = document.getElementById("oddEvenNumberInputField");
const resultShowElements = document.getElementById("oddEvenOutput");
const checkBtn = document.getElementById("checkBtn");


inputFieldElements.addEventListener("input", () => {
  const value = inputFieldElements.value.trim();

  if (value === "" || isNaN(value)) {
    checkBtn.disabled = true;
    checkBtn.classList.remove("bg-green-400"); 
  } else {
    checkBtn.disabled = false;
    checkBtn.classList.add("bg-green-400"); 
  }
});

checkBtn.addEventListener("click", () => {
  const inputValue = parseInt(inputFieldElements.value);

  if (inputValue % 2 === 0) {
    resultShowElements.innerText = "The Number Is Even.";
    resultShowElements.className =
      "text-black font-bold text-[20px] bg-green-400 rounded-lg p-1 mb-3 text-center";
  } else {
    resultShowElements.innerText = "The Number Is Odd.";
    resultShowElements.className =
      "text-black font-bold text-[20px] bg-blue-400 rounded-lg p-1 mb-3 text-center";
  }
  inputFieldElements.value = "";
  checkBtn.disabled = true;
  checkBtn.classList.remove("bg-green-400"); 
  
});
