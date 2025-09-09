document.addEventListener("DOMContentLoaded", () => {
  const contenedor = document.getElementById("detalleProducto");

  // Tomar el id del producto desde la URL
  const params = new URLSearchParams(window.location.search);
  const idProducto = params.get("id");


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

  // Busca el producto
  const producto = productos.find(p => p.id === idProducto);
  //Lo encuentra y hace toda la pega
  if (producto) {
    contenedor.innerHTML = `
      <div class="productoDetalle">
        <img src="${producto.img}" alt="${producto.nombre}">
        <h2>${producto.nombre}</h2>
        <p>${producto.descripcion}</p>
        <p class="precio">$${producto.precio}</p>
        <button id="agregarCarritoBtn">Agregar al carrito</button>
      </div>
    `;

    // Botón agregar al carrito
    document.getElementById("agregarCarritoBtn").addEventListener("click", () => {
      let carrito = JSON.parse(localStorage.getItem("carrito")) || [];
      carrito.push(producto);
      localStorage.setItem("carrito", JSON.stringify(carrito));
      alert("Producto agregado al carrito");
    });
  } else {
    contenedor.innerHTML = "<p>Producto no encontrado</p>";
  }
});
