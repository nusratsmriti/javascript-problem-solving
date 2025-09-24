const dayCheckerInputFieldElements = document.getElementById(
  "dayCheckerInputField"
);
const dayCheckerBtn = document.getElementById("dayCheckerBtn");
const dayCheckerOutput = document.getElementById("dayCheckerOutput");


dayCheckerInputFieldElements.addEventListener("input", () => {
  const value = dayCheckerInputFieldElements.value.trim();
  if (value === "" || isNaN(value) || value < 1 || value > 7) {
    dayCheckerBtn.disabled = true;
    dayCheckerBtn.classList.remove("bg-green-400");
  } else {
    dayCheckerBtn.disabled = false;
    dayCheckerBtn.classList.add("bg-green-400");
  }
  dayCheckerOutput.className = "text-center text-lg font-semibold";
});


dayCheckerBtn.addEventListener("click", () => {
  const dayNumber = parseInt(dayCheckerInputFieldElements.value);

  if (isNaN(dayNumber) || dayNumber < 1 || dayNumber > 7) {
    dayCheckerOutput.innerText = "Please enter a valid number between 1 and 7.";
    dayCheckerOutput.className =
      "text-red-600 font-bold bg-red-100 rounded-lg p-1 mt-2 text-center";
    dayCheckerInputFieldElements.focus();
    return;
  }

  let dayName = "";
  switch (dayNumber) {
    case 1:
      dayName = "Monday";
      break;
    case 2:
      dayName = "Tuesday";
      break;
    case 3:
      dayName = "Wednesday";
      break;
    case 4:
      dayName = "Thursday";
      break;
    case 5:
      dayName = "Friday";
      break;
    case 6:
      dayName = "Saturday";
      break;
    case 7:
      dayName = "Sunday";
      break;
  }

  dayCheckerOutput.innerText = `Day ${dayNumber} is: ${dayName}`;
  dayCheckerOutput.className =
    "text-black font-bold bg-blue-400 rounded-lg p-1 mt-2 text-center";

  dayCheckerInputFieldElements.value = "";
  dayCheckerBtn.disabled = true;
  dayCheckerBtn.classList.remove("bg-green-400");
  dayCheckerInputFieldElements.focus();
});
