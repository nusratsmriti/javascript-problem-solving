const leapYearInput = document.getElementById("leapYearInput");
const leapYearBtn = document.getElementById("leapYearBtn");
const leapYearOutput = document.getElementById("leapYearOutput");

leapYearInput.addEventListener("input", () => {
  const val = leapYearInput.value.trim();
  if (val === "" || isNaN(val) || val < 0) {
    leapYearBtn.disabled = true;
    leapYearBtn.classList.remove("bg-green-400");
  } else {
    leapYearBtn.disabled = false;
    leapYearBtn.classList.add("bg-green-400");
  }
  leapYearOutput.className = "text-center font-semibold";
});

leapYearBtn.addEventListener("click", () => {
  const year = parseInt(leapYearInput.value);
  let isLeap = false;

  if ((year % 4 === 0 && year % 100 !== 0) || year % 400 === 0) {
    isLeap = true;
  }

  leapYearOutput.innerText = isLeap
    ? `${year} is a Leap Year.`
    : `${year} is NOT a Leap Year.`;
  leapYearOutput.className =
    "text-black font-bold bg-blue-400 rounded-lg p-1 mt-2 text-center";

  leapYearInput.value = "";
  leapYearBtn.disabled = true;
  leapYearBtn.classList.remove("bg-green-400");
  leapYearInput.focus();
});
