const c = Number(prompt("Nhập độ C:"));

if (isNaN(c)) {
  alert("Vui lòng nhập số hợp lệ!");
} else {
  const f = c * 1.8 + 32;
  alert(`${c}°C = ${f}°F`);
}
