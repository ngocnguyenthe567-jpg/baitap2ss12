const a = Number(prompt("a:"));
const b = Number(prompt("b:"));
const c = Number(prompt("c:"));

if (a === 0) {
  // chuyển về bậc 1
  if (b === 0) {
    alert(c === 0 ? "Vô số nghiệm" : "Vô nghiệm");
  } else {
    alert(`Nghiệm: x = ${-c / b}`);
  }
} else {
  const delta = b * b - 4 * a * c;

  if (delta < 0) {
    alert("Vô nghiệm");
  } else if (delta === 0) {
    alert(`Nghiệm kép x = ${-b / (2 * a)}`);
  } else {
    const x1 = (-b + Math.sqrt(delta)) / (2 * a);
    const x2 = (-b - Math.sqrt(delta)) / (2 * a);
    alert(`2 nghiệm: x1 = ${x1}, x2 = ${x2}`);
  }
}
