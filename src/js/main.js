function numeros() {
  let contenedor = document.getElementById("resultado");

  for (let i = 50; i >= 20; i--) {
    console.log("🚀 ~ numeros ~ i:", i);
    contenedor.innerHTML += i + "<br>";
  }
}

function pares() {
  let num1 = parseInt(document.getElementById("num1").value);
  let num2 = parseInt(document.getElementById("num2").value);
  let result = document.getElementById("res");

  for (let i = num1; i <= num2; i++) {
    if (i % 2 === 0) {
      console.log("🚀 ~ pares ~ i:", i);
      result.innerHTML += i + "<br>";
    }
  }
}


let productos = [];

function agregarProducto() {
  
let input = document.getElementById("prod1");
let precio = parseFloat(input.value);

    if (!isNaN(precio)) {
      productos.push(precio);
      console.log("Productos:", productos);
      input.value = "";
    } else {
     alert("Ingresa un número válido");
    }
}


 function calcularTotal() {

    let total = 0;
    for (let i = 0; i < productos.length; i++) {
        total += productos[i];
    }

     if (total >= 100) {
        total -= total * 0.15;
      }

      document.getElementById("result").innerText =
        "Total a pagar: $" + total.toFixed(2);

      console.log("Total:", total);

 }
