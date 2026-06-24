let carrito = [];

function agregar(btn){

  let p = btn.parentElement;

  let nombre = p.dataset.nombre;
  let precio = parseFloat(p.dataset.precio);

  carrito.push({nombre, precio});

  actualizar();
}

function actualizar(){

  let lista = document.getElementById("carrito-lista");
  let total = 0;

  lista.innerHTML = "";

  carrito.forEach(item => {

    let li = document.createElement("li");
    li.textContent = `${item.nombre} - Bs ${item.precio}`;
    lista.appendChild(li);

    total += item.precio;
  });

  document.getElementById("total").textContent =
  "Total: Bs " + total;
}

function enviarWhatsApp(){

  let mensaje = "Hola quiero hacer un pedido:%0A%0A";

  let total = 0;

  carrito.forEach(item => {
    mensaje += `• ${item.nombre} - Bs ${item.precio}%0A`;
    total += item.precio;
  });

  let anticipo = total * 0.5;

  mensaje += `%0A💰 Total: Bs ${total}`;
  mensaje += `%0A💵 Anticipo (50%): Bs ${anticipo}`;
  mensaje += `%0A📅 Pedido con 2 a 4 días de anticipación`;

  let url =
  "https://wa.me/59173307938?text=" + mensaje;

  window.open(url, "_blank");
}

function filtrar(cat){

  let productos =
  document.querySelectorAll(".producto");

  productos.forEach(p => {

    if(cat === "todos" || p.dataset.categoria === cat){
      p.style.display = "block";
    } else {
      p.style.display = "none";
    }

  });

}