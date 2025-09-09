document.addEventListener('DOMContentLoaded', () => {
  const carritoContainer = document.getElementById('carritoItems');
  const totalCarritoElem = document.getElementById('totalCarrito');
  const contadorElem = document.getElementById('contadorCarrito');
  const comprarBtn = document.getElementById('comprarBtn');


  const productos = [
    { id: "1", nombre: "Volante Logitech G923", precio: 320.000, img: "imagenes/Volante G923.webp"},
    { id: "2", nombre: "PlaySeat", precio: 450.000, img: "imagenes/Playset.webp"},
    { id: "3", nombre: "Pedales Thurmaster", precio: 199.000, img: "imagenes/PedalesTurmaster.jpg"},
    { id: "4", nombre: "Aston Martin F1 temporada 2024", precio: 10.990, img: "imagenes/ast1.jpg"},
    { id: "5", nombre: "Visa Cash App F1 temporada 2024 Livery Miami", precio: 8.900, img: "imagenes/visa1.jpg"},
    { id: "6", nombre: "F1 Escala 1/24 Alpine", precio: 9.000, img: "imagenes/alp1.jpg" },
    { id: "7", nombre: "F1 Williams Niggel Mansel", precio: 9.000, img: "imagenes/wl1.jpg" },
    { id: "8", nombre: "Volante Moza Tipo F1", precio: 189.990, img: "imagenes/Volante Moza F1.png" },
  ];

  let carrito = JSON.parse(localStorage.getItem('carrito')) || [];

  function actualizarContador() {
    contadorElem.textContent = carrito.length;
  }

  function renderizarCarrito() {
    carritoContainer.innerHTML = '';
    let total = 0;

    carrito.forEach(item => {
      const producto = productos.find(p => p.id === item.id);
      if (!producto) return;

      const subtotal = producto.precio * item.cantidad;
      total += subtotal;

      const card = document.createElement('article');
      card.classList.add('product-card');
      card.innerHTML = `
        <img src="${producto.img}" alt="${producto.nombre}">
        <h3>${producto.nombre}</h3>
        <p>Precio: $${producto.precio}</p>
        <p>Cantidad: 
          <button class="menos" data-id="${producto.id}">-</button>
          ${item.cantidad}
          <button class="mas" data-id="${producto.id}">+</button>
        </p>
        <p>Subtotal: $${subtotal}</p>
        <button class="eliminar" data-id="${producto.id}">Eliminar</button>
      `;
      carritoContainer.appendChild(card);
    });

    totalCarritoElem.textContent = total.toFixed(2);

    document.querySelectorAll('.mas').forEach(btn => {
      btn.addEventListener('click', () => {
        const prod = carrito.find(p => p.id === btn.dataset.id);
        prod.cantidad++;
        guardarYCargar();
      });
    });

    document.querySelectorAll('.menos').forEach(btn => {
      btn.addEventListener('click', () => {
        const prod = carrito.find(p => p.id === btn.dataset.id);
        if(prod.cantidad > 1) prod.cantidad--;
        guardarYCargar();
      });
    });

    document.querySelectorAll('.eliminar').forEach(btn => {
      btn.addEventListener('click', () => {
        carrito = carrito.filter(p => p.id !== btn.dataset.id);
        guardarYCargar();
      });
    });
  }

  function guardarYCargar() {
    localStorage.setItem('carrito', JSON.stringify(carrito));
    actualizarContador();
    renderizarCarrito();
  }

  comprarBtn.addEventListener('click', () => {
    if(carrito.length === 0){
      alert("Tu carrito está vacío!");
      return;
    }
    alert("Compra finalizada! Gracias por tu compra.");
    carrito = [];
    guardarYCargar();
  });

  guardarYCargar();
});
