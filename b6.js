const a = Number(prompt("a:"));
const b = Number(prompt("b:"));

if (a === 0) {
  if (b === 0) {
    alert("Phương trình vô số nghiệm");
  } else {
    alert("Phương trình vô nghiệm");
  }
} else {
  const x = -b / a;
  alert(`Nghiệm: x = ${x}`);
}
