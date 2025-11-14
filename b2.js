const m = Number(prompt("Nhập mét:"));

if (m < 0) {
  alert("Chiều dài không thể âm");
} else {
  const ft = m * 3.2808;
  alert(`${m}m = ${ft} feet`);
}
