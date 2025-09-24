function GetField(inputId, checkBtnId, OutputId) {
  const inputField = document.getElementById(inputId);
  const checkBtn = document.getElementById(checkBtnId);
  const outputElement = document.getElementById(OutputId);
  return { inputField, checkBtn, outputElement };
}

