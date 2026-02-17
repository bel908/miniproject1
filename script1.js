function checkBudget() {
  let budget = parseFloat(prompt("Enter your budget:"));
  let price = parseFloat(prompt("Enter item price:"));
  let savings = parseFloat(prompt("Enter savings (optional):")) || 0;

  let total = budget + savings;

  if (total >= price) {
    alert("Yes! You can afford it.");
  } else {
    alert("Sorry, you cannot afford it.");
  }
}