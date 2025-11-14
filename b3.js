const a = Number(prompt("Cạnh a:"));

if (a <= 0) {
  alert("Cạnh phải > 0");
} else {
  const area = a * a;
  alert(`Diện tích: ${area}`);
}
