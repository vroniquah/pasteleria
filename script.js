let carrito = [];
let descuento = 0; 
let beneficio = ""; 

function agregarAlCarrito(nombre, precio, mensaje = "") {
  let producto = carrito.find(p => p.nombre === nombre && p.mensaje === mensaje);

  if (producto) {
    producto.cantidad++;
  } else {
    carrito.push({ nombre, precio, cantidad: 1, mensaje });
  }
  renderCarrito();
}

function eliminarDelCarrito(index) {
  carrito.splice(index, 1);
  renderCarrito();
}

function renderCarrito() {
  const items = document.getElementById('items');
  items.innerHTML = '';
  let total = 0;

  carrito.forEach((prod, index) => {
    let precioFinal = prod.precio - (prod.precio * descuento);
    let subtotal = precioFinal * prod.cantidad;
    total += subtotal;

    items.innerHTML += `
      <div class="carrito-item">
        <strong>${prod.nombre}</strong> 
        ${prod.mensaje ? `(Mensaje: "${prod.mensaje}")` : ""} <br>
        Cant: ${prod.cantidad} - $${subtotal.toLocaleString('es-CL')}
        <button onclick="eliminarDelCarrito(${index})">X</button>
      </div>
    `;
  });
  document.getElementById('total').textContent = total.toLocaleString('es-CL');
}

document.getElementById("formRegistro").addEventListener("submit", function(e) {
  e.preventDefault();

  const edad = parseInt(document.getElementById("edad").value);
  const codigo = document.getElementById("codigo").value.trim();
  const correo = document.getElementById("correo").value.trim();

  if (codigo.toUpperCase() === "FELICES50") {
    descuento = 0.10;
    beneficio = "Tienes un 10% de descuento de por vida 🥳";
  } 
  else if (edad >= 50) {
    descuento = 0.50;
    beneficio = "Tienes un 50% de descuento en todos los productos 🎉";
  } 
  else if (correo.endsWith("@duocuc.cl")) {
    descuento = 0;
    beneficio = "En tu cumpleaños recibirás una torta gratis 🎂";
  } 
  else {
    descuento = 0;
    beneficio = "Disfruta nuestras promociones especiales.";
  }

  document.getElementById("beneficio").textContent = beneficio;
  renderCarrito();
});

document.getElementById("abrirCarrito").addEventListener("click", function() {
  document.getElementById("carrito").classList.add("visible");
});
document.getElementById("cerrarCarrito").addEventListener("click", function() {
  document.getElementById("carrito").classList.remove("visible");
});

function filtrar(categoria) {
  const productos = document.querySelectorAll('.producto');
  productos.forEach(p => {
    if (categoria === 'all' || p.dataset.cat === categoria) {
      p.style.display = 'block';
    } else {
      p.style.display = 'none';
    }
  });
}

function finalizarCompra() {
  if (carrito.length === 0) {
    alert("Tu carrito está vacío 🛒");
    return;
  }

  let total = 0;
  let detalle = "🧾 BOLETA PASTELERÍA MIL SABORES\n\n";

  carrito.forEach((prod) => {
    let precioFinal = prod.precio - (prod.precio * descuento);
    let subtotal = precioFinal * prod.cantidad;
    total += subtotal;
    detalle += `${prod.nombre} x${prod.cantidad} = $${subtotal.toLocaleString('es-CL')}\n`;
    if (prod.mensaje) detalle += `   ➝ Mensaje: "${prod.mensaje}"\n`;
  });

  detalle += `\n${beneficio ? "Beneficio aplicado: " + beneficio + "\n" : ""}`;
  detalle += `TOTAL: $${total.toLocaleString('es-CL')}\n`;
  detalle += `N° de orden: ${Math.floor(Math.random() * 100000)}`;

  alert(detalle);

  carrito = [];
  renderCarrito();
}

document.getElementById("formEnvio").addEventListener("submit", function(e) {
  e.preventDefault();

  const codigo = document.getElementById("codigoEnvio").value.trim();
  const fecha = document.getElementById("fechaEntrega").value;
  let resultado = "";

  if (!codigo) {
    resultado = "❌ Por favor, ingresa tu código de seguimiento.";
  } else {
    resultado = `📦 El pedido con código <b>${codigo}</b> está en tránsito. 
    🚚 Fecha estimada de entrega: <b>${fecha || "pendiente de elegir"}</b>`;
  }

  document.getElementById("resultadoEnvio").innerHTML = resultado;
});

function compartir(red) {
  let url = encodeURIComponent("https://mi-pasteleria.com/catalogo");
  let texto = encodeURIComponent("Mira estas deliciosas tortas 🍰😍");

  let link = "";
  if (red === "facebook") {
    link = `https://www.facebook.com/sharer/sharer.php?u=${url}`;
  } else if (red === "twitter") {
    link = `https://twitter.com/intent/tweet?text=${texto}&url=${url}`;
  } else if (red === "whatsapp") {
    link = `https://wa.me/?text=${texto} ${url}`;
  }

  window.open(link, "_blank");
}

function mostrarRecomendaciones() {
  const lista = document.getElementById("listaRecomendaciones");
  lista.innerHTML = ""; 

  const recomendaciones = [
    "Torta de Chocolate con Avellanas",
    "Cheesecake de Frutilla",
    "Brownies Sin Azúcar",
    "Torta Vegana de Zanahoria"
  ];

  recomendaciones.forEach(prod => {
    let li = document.createElement("li");
    li.textContent = `👉 ${prod}`;
    lista.appendChild(li);
  });
}

