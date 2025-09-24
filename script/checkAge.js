const votingCheckerInput = document.getElementById("votingCheckerInput");
const votingCheckerBtn = document.getElementById("votingCheckerBtn");
const votingCheckerOutput = document.getElementById("votingCheckerOutput");

// Enable button only if input is not empty
votingCheckerInput.addEventListener("input", () => {
  const value = votingCheckerInput.value.trim();
  if (value === "" || isNaN(value) || value < 0) {
    votingCheckerBtn.disabled = true;
    votingCheckerBtn.classList.remove("bg-green-400");
  } else {
    votingCheckerBtn.disabled = false;
    votingCheckerBtn.classList.add("bg-green-400");
  }

  // Reset output while typing
  votingCheckerOutput.className = "text-center text-lg font-semibold";
});

// Check voting eligibility
votingCheckerBtn.addEventListener("click", () => {
  const age = parseInt(votingCheckerInput.value);
  let resultText = "";

  if (age >= 18) {
    resultText = "You are eligible to vote.";
  } else {
    resultText = `You are not eligible to vote. You need ${
      18 - age
    } more year(s).`;
  }

  votingCheckerOutput.innerText = resultText;
  votingCheckerOutput.className =
    "text-black font-bold bg-blue-400 rounded-lg p-1 mt-2 text-center";

  
  votingCheckerInput.value = "";
  votingCheckerBtn.disabled = true;
  votingCheckerBtn.classList.remove("bg-green-400");
  votingCheckerInput.focus();
});
