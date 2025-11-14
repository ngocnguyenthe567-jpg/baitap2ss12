const a = Number(prompt("Cạnh a:"));
const b = Number(prompt("Cạnh b:"));

if (a > 0 && b > 0) {
  alert(`Diện tích tam giác: ${(a * b) / 2}`);
} else {
  alert("Cạnh phải > 0");
}
