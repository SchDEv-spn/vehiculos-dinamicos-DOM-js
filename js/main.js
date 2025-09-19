// Creamos las constantes globales para los elementos principales
const foto = document.getElementById('foto-url');   // Input para la URL de la foto
const nombre = document.getElementById('nombre');   // Input para el nombre del vehículo
const marca = document.getElementById('marca');     // Input para la marca
const modelo = document.getElementById('modelo');   // Input para el modelo
const km = document.getElementById('km-car');       // Input para el kilometraje
const precio = document.getElementById('precio');   // Input para el precio
const addbtn = document.getElementById('add-btn');  // Botón de añadir
const contCards = document.getElementById('cont-card'); // Contenedor de tarjetas
const form = document.getElementById('vehiculo-form');  // Formulario principal

// Creamos la funcion que nos permite crear una nueva tarjeta a partir del formulario
// Toda etiqueta que vamos a crear es a partir de la etiqueta pre-existente
function createVehicleCard(fotoInp, nombreInp, marcaInp, modeloInp, kmInp, precioInp) {
    // Creamos el nodo padre
    const item = document.createElement('div');
    item.classList.add('col-md-6', 'item-vehiculo');

    // Creamos el contenedor principal de la tarjeta
    const div2 = document.createElement('div');
    div2.classList.add('card', 'h-100');

    // Creamos la imagen del vehículo
    const img = document.createElement('img');
    img.setAttribute('src', fotoInp);
    img.classList.add('card-img-top', 'w-100');
    img.setAttribute('alt', 'Foto vehículo');

    // Creamos el cuerpo de la tarjeta
    const div3 = document.createElement('div');
    div3.classList.add('card-body');

    // Creamos el título con el nombre
    const h3 = document.createElement('h3');
    h3.classList.add('card-title');
    h3.textContent = nombreInp;

    // Creamos el subtítulo con la marca
    const h4N = document.createElement('h4');
    h4N.classList.add('card-subtitle', 'text-muted');
    h4N.textContent = marcaInp;

    // Creamos el texto para el modelo
    const h4M = document.createElement('h4');
    h4M.classList.add('card-text');
    h4M.textContent = modeloInp;

    // Creamos el texto para el kilometraje
    const h4K = document.createElement('h4');
    h4K.classList.add('card-text');
    h4K.textContent = kmInp;

    // Creamos el precio
    const h2 = document.createElement('h2');
    h2.classList.add('text-success');
    h2.textContent = precioInp;

    // Creamos el contenedor de los botones
    const div4 = document.createElement('div');
    div4.classList.add('d-flex', 'justify-content-between', 'mt-3');

    // Creamos el botón de comprar
    const buyBtn = document.createElement('button');
    buyBtn.classList.add('btn', 'btn-success');
    buyBtn.textContent = 'Comprar';

    // Creamos el botón de eliminar
    const deleteBtn = document.createElement('button');
    deleteBtn.classList.add('btn', 'btn-danger');
    deleteBtn.textContent = 'Eliminar';

    //Ensamblamos dentro del nodo padre sus nodos hijos, es decir la estructura de la tarjeta
    item.appendChild(div2);
    div2.appendChild(img);
    div2.appendChild(div3)
    div3.appendChild(h3);
    div3.appendChild(h4N);
    div3.appendChild(h4M);
    div3.appendChild(h4K);
    div3.appendChild(h2);
    div3.appendChild(div4)
    div4.appendChild(buyBtn);
    div4.appendChild(deleteBtn);

    // Retornamos la tarjeta completa
    return item;
}

// Evento submit del formulario
form.addEventListener('submit', (e) =>{
    e.preventDefault(); // Evitamos que la página se recargue

    // Obtenemos valores de los inputs (si la foto está vacía, asignamos una por defecto)
    const fotoInp = foto.value.trim() || 'https://www.buyatoyota.com/sharpr/bat/assets/img/vehicle-info/grsupra/2026/hero-image.png';
    const nombreInp = nombre.value.trim();
    const marcaInp = marca.value.trim();
    const modeloInp = modelo.value.trim();
    const kmInp = km.value.trim();
    const precioInp = precio.value.trim();

    // Validamos que no existan campos vacíos
    if (fotoInp == "" || nombreInp == "" || marcaInp == "" || modeloInp == "" || kmInp == ""  || precioInp == "") {
        alert('No se puede crear una tarjeta vacia');
    } else {
        // Creamos la nueva tarjeta
        const newCard = createVehicleCard(fotoInp, nombreInp, marcaInp, modeloInp, kmInp, precioInp);

        // Agregamos la tarjeta al contenedor
        contCards.appendChild(newCard);

        // Agregamos los eventos a la tarjeta creada
        eventsItemCard(newCard)

        // Limpiamos los inputs
        foto.value = "";
        nombre.value = "";
        marca.value = "";
        modelo.value = "";
        km.value = "";
        precio.value = "";
    }
});

// Función que agrega eventos a los botones de cada tarjeta
function eventsItemCard(item) {
    const buyBtn = item.querySelector('button');    // Selecciona el primer botón (comprar)
    const deleteBtn = item.querySelector('.btn-danger'); // Selecciona el primer botón otra vez (error, debería ser distinto)

    buyBtn.addEventListener('click', () =>{
        alert('felicidades has comprado un mecho de carro')
    })

    // Evento para eliminar la tarjeta
    deleteBtn.addEventListener('click', () =>{
        item.remove();
    })
}
