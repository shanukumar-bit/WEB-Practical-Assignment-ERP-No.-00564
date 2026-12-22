const firstInput = document.getElementById("firstNumber");
const secondInput = document.getElementById("secondNumber");
const result = document.getElementById("result");

function calculate(operation) {
  const firstText = firstInput.value.trim();
  const secondText = secondInput.value.trim();

  if (firstText === "" || secondText === "") {
    result.textContent = "Please enter both numbers.";
    return;
  }

  const first = Number(firstText);
  const second = Number(secondText);
  let answer;

  switch (operation) {
    case "add":
      answer = first + second;
      break;
    case "subtract":
      answer = first - second;
      break;
    case "multiply":
      answer = first * second;
      break;
    case "divide":
      if (second === 0) {
        result.textContent = "Cannot divide by zero.";
        return;
      }
      answer = first / second;
      break;
    default:
      result.textContent = "Unknown operation.";
      return;
  }

  result.textContent = `Result: ${answer}`;
}

document.querySelectorAll("button[data-operation]").forEach((button) => {
  button.addEventListener("click", () => calculate(button.dataset.operation));
});
