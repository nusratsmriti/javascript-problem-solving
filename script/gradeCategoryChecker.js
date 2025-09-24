const gradeCategoryCheckerInputFieldElements = document.getElementById(
  "gradeCategoryCheckerInputField"
);
const gradeCategoryCheckerBtn = document.getElementById(
  "gradeCategoryCheckerBtn"
);
const gradeCategoryCheckerOutput = document.getElementById(
  "gradeCategoryCheckerOutput"
);


gradeCategoryCheckerInputFieldElements.addEventListener("input", () => {
  const value = gradeCategoryCheckerInputFieldElements.value.trim();

  if (value === "" || isNaN(value)) {
    gradeCategoryCheckerBtn.disabled = true;
    gradeCategoryCheckerBtn.classList.remove("bg-green-400");
  } else {
    gradeCategoryCheckerBtn.disabled = false;
    gradeCategoryCheckerBtn.classList.add("bg-green-400");
  }
});


gradeCategoryCheckerBtn.addEventListener("click", () => {
  const grade = parseInt(gradeCategoryCheckerInputFieldElements.value);

  if (isNaN(grade) || grade < 0 || grade > 100) {
    gradeCategoryCheckerOutput.innerText =
      "Please enter a valid grade between 0 and 100.";
    gradeCategoryCheckerOutput.className =
      "text-black font-bold text-[20px] bg-red-400 rounded-lg p-1 mb-3 text-center";
    return;
  }

  if (grade >= 90) {
    gradeCategoryCheckerOutput.innerText = "Your grade category is: A";
  } else if (grade >= 80) {
    gradeCategoryCheckerOutput.innerText = "Your grade category is: B";
  } else if (grade >= 70) {
    gradeCategoryCheckerOutput.innerText = "Your grade category is: C";
  } else if (grade >= 60) {
    gradeCategoryCheckerOutput.innerText = "Your grade category is: D";
  } else {
    gradeCategoryCheckerOutput.innerText = "Your grade category is: F";
  }

  gradeCategoryCheckerOutput.className =
    "text-black font-bold text-[20px] bg-[#BDE3C3] rounded-lg p-1 mb-3 text-center";
  gradeCategoryCheckerInputFieldElements.value = "";
  gradeCategoryCheckerBtn.disabled = true;
  gradeCategoryCheckerBtn.classList.remove("bg-green-400");
});
