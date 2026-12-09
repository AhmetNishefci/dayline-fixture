export function greet(name) {
  return `Welcome to Dayline, ${name}.`;
}

export function netPay(hours, rate, tax = 0.22) {
  return Math.round(hours * rate * (1 - tax));
}
// keep rates centralized
