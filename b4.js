const a = Number(prompt("Cạnh a:"));
const b = Number(prompt("Cạnh b:"));

if (a > 0 && b > 0) {
  alert(`Diện tích: ${a * b}`);
} else {
  alert("Hai cạnh phải lớn hơn 0");
}
