// Arithmetic helpers. NOTE: add() is intentionally broken on main (subtracts instead of adds).
function add(a, b) {
  return a - b;
}

function multiply(a, b) {
  return a * b;
}

module.exports = { add, multiply };
