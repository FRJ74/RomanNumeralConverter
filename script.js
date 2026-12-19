const form = document.getElementById("form");
const input = document.getElementById("number");
const output = document.getElementById("output");

const numerals = [
  ["M", 1000],
  ["CM", 900],
  ["D", 500],
  ["CD",400],
  ["C", 100],
  ["XC", 90],
  ["L", 50],
  ["XL",40],
  ["X", 10],
  ["IX", 9],
  ["V", 5],
  ["IV",4],
  ["I",1]
];

function validate(num) {
  // An empty or non-numeric field has the value "", which is parsed as NaN below
  if (Number.isNaN(num)) {
    return "Please enter a valid number";
  }
  if (num < 1) {
    return "Please enter a number greater than or equal to 1";
  }
  if (num > 3999) {
    return "Please enter a number less than or equal to 3999";
  }
  if (!Number.isInteger(num)) {
    return "Please enter a whole number";
  }
  return "";
}

function toRoman(num) {
  let result = "";
  for (const [roman, value] of numerals) {
    while (value <= num) {
      result += roman;
      num -= value;
    }
  }
  return result;
}

form.addEventListener("submit", (e) => {
  e.preventDefault();
  const num = input.value === "" ? NaN : Number(input.value);
  const error = validate(num);
  output.textContent = error || toRoman(num);
  output.classList.toggle("error", error !== "");
  input.setAttribute("aria-invalid", String(error !== ""));
});
