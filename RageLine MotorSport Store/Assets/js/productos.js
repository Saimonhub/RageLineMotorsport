document.addEventListener('DOMContentLoaded', () => {
  const botones = document.querySelectorAll('.agregar-carrito');
  const contadorElem = document.getElementById('contadorCarrito');

  // Leer carrito del localStorage
  let carrito = JSON.parse(localStorage.getItem('carrito')) || [];

  // Productos (igual que carrito.js)
  const productos = [
    { id: "1", nombre: "Volante Logitech G923", precio: 320.000, img: "imagenes/Volante G923.webp", descripcion: "Volante con pedales y tecnología Trueforce." },
    { id: "2", nombre: "PlaySeat", precio: 450.000, img: "imagenes/Playset.webp", descripcion: "Asiento Cokpit Generacion 2025." },
    { id: "3", nombre: "Pedales Thurmaster", precio: 199.000, img: "imagenes/PedalesTurmaster.jpg", descripcion: "Unos pedales que te llevan a sentir las mejores sensaciones en el motorsport." },
    { id: "4", nombre: "Aston Martin F1 temporada 2024", precio: 10.990, img: "imagenes/ast1.jpg", descripcion: "Aston Martin F1 temporada 2024 Fernando Alonso LIvery Oficial." },
    { id: "5", nombre: "Visa Cash App F1 temporada 2024 Livery Miami", precio: 8.900, img: "imagenes/visa1.jpg", descripcion: "Visa Cash App F1 temporada 2024 Livery Miami." },
    { id: "6", nombre: "F1 Escala 1/24 Alpine", precio: 9.000, img: "imagenes/alp1.jpg", descripcion: "F1 Escala 1/24 Alpine." },
    { id: "7", nombre: "F1 Williams Niggel Mansel", precio: 9.000, img: "imagenes/wl1.jpg", descripcion: "F1 Escala 1/24 Williams Temporada 1994." },
    { id: "8", nombre: "Volante Moza Tipo F1", precio: 189.990, img: "imagenes/Volante Moza F1.png", descripcion: "Volante Moza Tipo F1 ." },
  ];

  function actualizarContador() {
    contadorElem.textContent = carrito.length;
  }

  botones.forEach(btn => {
    btn.addEventListener('click', () => {
      const id = btn.dataset.id;
      const item = carrito.find(p => p.id === id);

      if(item) {
        item.cantidad++;
      } else {
        carrito.push({id: id, cantidad: 1});
      }

      localStorage.setItem('carrito', JSON.stringify(carrito));
      actualizarContador();
      alert("Producto agregado al carrito!");
    });
  });

    // Ejemplo dentro del renderizado de productos
  productos.forEach(p => {
    contenedor.innerHTML += `
      <div class="producto">
        <a href="detalleProducto.html?id=${p.id}">
          <img src="${p.img}" alt="${p.nombre}">
          <h3>${p.nombre}</h3>
        </a>
        <p>$${p.precio}</p>
        <button onclick="agregarAlCarrito('${p.id}')">Agregar al carrito</button>
      </div>
    `;
  });


  // Inicializar contador
  actualizarContador();
});
