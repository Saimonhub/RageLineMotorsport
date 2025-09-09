document.addEventListener('DOMContentLoaded', () => {
  const botones = document.querySelectorAll('.add-to-cart');
  let carrito = JSON.parse(localStorage.getItem("carrito")) || [];

  botones.forEach(btn => {
    btn.addEventListener('click', () => {
      const id = btn.dataset.id;
      const itemExistente = carrito.find(item => item.id === id);

      if(itemExistente){
        itemExistente.cantidad += 1;
      } else {
        carrito.push({id: id, cantidad: 1});
      }

      localStorage.setItem("carrito", JSON.stringify(carrito));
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


  function actualizarContador() {
    const contador = document.getElementById('contadorCarrito');
    contador.textContent = carrito.length;
  }

  actualizarContador();
});
