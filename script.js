const productos = [
{
nombre:"Audífonos Premium",
precioOriginal:100,
precioDescuento:59,
imagen:"https://via.placeholder.com/250"
},
{
nombre:"Smartwatch 3D",
precioOriginal:150,
precioDescuento:89,
imagen:"https://via.placeholder.com/250"
},
{
nombre:"Laptop Gaming",
precioOriginal:1200,
precioDescuento:899,
imagen:"https://via.placeholder.com/250"
}
];

const contenedor = document.getElementById("productos");

productos.forEach(producto=>{
const card = document.createElement("div");
card.classList.add("card");

card.innerHTML = `
<img src="${producto.imagen}">
<h2>${producto.nombre}</h2>
<p class="precio-original">$${producto.precioOriginal}</p>
<p class="precio-descuento">$${producto.precioDescuento}</p>
<button onclick="alert('Producto agregado al carrito')">
Comprar Ahora
</button>
`;

contenedor.appendChild(card);
});