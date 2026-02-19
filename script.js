var a = +prompt("Birinchi raqamni kiriting").trim()
var b = +prompt("Ikkinchi raqamni kiriting").trim()
var amal = prompt("Amalni kiriting").trim()
var javob;
switch (amal) {
  case "+":
    javob = a + b;
    break;

  case "-":
    javob = a - b;
    break;

  case "*":
    javob = a * b;
    break;

  case "/":
    javob = b == 0 ? "0 ga bo‘linmaydi" : a / b;
    break;
}

alert("Javob: " + javob);
