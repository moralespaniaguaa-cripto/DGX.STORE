const productos = [
  {
    nombre: "Essential Hoodie - Stretch Lim",
    precio: 1700,
    imagen: "imagenes/strech-lim.jpg"
  },
  {
    nombre: "Essential Hoodie - Dark Oatmeal",
    precio: 1700,
    imagen: "imagenes/dark-oatmeal.jpg"
  },
  {
    nombre: "Essential Hoodie - Light Oatmeal",
    precio: 1700,
    imagen: "imagenes/ligth-oatmeal.jpg"
  }
];

let carrito = [];
let total = 0;

const contenedor = document.getElementById("productos");
const listaCarrito = document.getElementById("lista-carrito");
const totalTexto = document.getElementById("total");

productos.forEach((producto, index) => {
  contenedor.innerHTML += `
    <div class="producto">
      <img src="${producto.imagen}" alt="${producto.nombre}">
      <h3>${producto.nombre}</h3>
      <p>$${producto.precio} MXN</p>

      <label>Talla:</label>
      <select id="talla-${index}">
        <option value="XS">XS</option>
        <option value="S">S</option>
        <option value="M">M</option>
        <option value="L">L</option>
      </select>

      <button onclick="agregar(${index})"
    </div>
  `;
});

  
