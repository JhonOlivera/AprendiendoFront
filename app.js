const catalogo = document.querySelector('.catalogo');

const pesos = new Intl.NumberFormat('es-CO', {
  style: 'currency',
  currency: 'COP',
  maximumFractionDigits: 0,
});

const contador = document.querySelector('#contador');
const totalPedido = document.querySelector('#total');
let cantidad = 0;
let total = 0;

function crearTarjeta(producto) {
  const tarjeta = document.createElement('article');
  tarjeta.className = 'producto';

  // NUEVO: la foto del producto
  const foto = document.createElement('img');
  foto.src = producto.imagen;
  foto.alt = producto.nombre;
  foto.loading = 'lazy';
  foto.className = 'foto-producto';

  const nombre = document.createElement('h3');
  nombre.textContent = producto.nombre;

  const precio = document.createElement('p');
  precio.textContent = pesos.format(producto.precio);

  const boton = document.createElement('button');
  boton.className = 'agregar';
  boton.textContent = 'Agregar';
  boton.addEventListener('click', () => {
    cantidad = cantidad + 1;
    total = total + producto.precio;
    contador.textContent = cantidad;
    totalPedido.textContent = pesos.format(total);
  });

  // NUEVO: la foto va primero en la tarjeta
  tarjeta.append(foto, nombre, precio, boton);
  return tarjeta;
}

async function cargarProductos() {
  catalogo.textContent = 'Cargando productos…';
  try {
    const respuesta = await fetch('productos.json');
    if (!respuesta.ok) {
      throw new Error('Respuesta ' + respuesta.status);
    }
    const productos = await respuesta.json();
    catalogo.textContent = '';
    productos.forEach((producto) => {
      catalogo.append(crearTarjeta(producto));
    });
  } catch (error) {
    catalogo.textContent = 'No pudimos cargar los productos. Intenta de nuevo más tarde.';
    console.error(error);
  }
}

cargarProductos();

const formulario = document.querySelector('.formulario');
const mensaje = document.querySelector('#mensaje');

formulario.addEventListener('submit', (evento) => {
  evento.preventDefault();
  if (cantidad === 0) {
    mensaje.textContent = 'Agrega al menos un producto antes de encargar.';
    return;
  }
  const datos = new FormData(formulario);
  mensaje.textContent = `Gracias, ${datos.get('nombre')}. Tu pedido de ${cantidad} productos (${pesos.format(total)}) queda para recoger a las ${datos.get('hora')}.`;
  formulario.reset();
});