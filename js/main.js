// constantes globales
const fotoUrl = document.getElementById('foto-url');
const nombreCar = document.getElementById('nombre');
const marcaCar = document.getElementById('marca');
const modeloCar = document.getElementById('modelo');
const kmCar = document.getElementById('km-car');
const precioCar = document.getElementById('precio');
const addBtn = document.getElementById('addBtn');
const contCards = document.getElementById('cont-card'); 
const form = document.getElementById('vehiculo-form');


function createVehicleCard(fotoInp, nombreInp, marcaInp, modeloInp, kmInp, precioInp) {
    const item = document.createElement('div');
    item.classList.add('col-md-6', 'item-vehiculo');

    const div2 = document.createElement('div');
    div2.classList.add('card', 'h-100');

    const img = document.createElement('img');
    img.setAttribute('src', fotoInp);
    img.classList.add("card-img-top", "w-100");
    img.setAttribute('alt', 'Foto vehículo');

    const div3 = document.createElement('div');
    div3.classList.add('card-body');

    const h3 = document.createElement('h3');
    h3.classList.add('card-title');
    h3.textContent = nombreInp;

    const h4 = document.createElement('h4');
    h4.classList.add('card-subtitle', 'text-muted');
    h4.textContent = marcaInp;

    const h4modelo = document.createElement('h4');
    h4modelo.classList.add('card-text');
    h4modelo.textContent = `Modelo: ${modeloInp}`;

    const h4km = document.createElement('h4');
    h4km.classList.add('card-text');
    h4km.textContent = `Kilometraje: ${kmInp} km`;

    const h2 = document.createElement('h2');
    h2.classList.add('text-success');
    h2.textContent = `$${precioInp}`;

    const div4 = document.createElement('div');
    div4.classList.add('d-flex', 'justify-content-between', 'mt-3');

    const btnComprar = document.createElement('button');
    btnComprar.classList.add('btn', 'btn-success');
    btnComprar.textContent = 'Comprar';

    const btnEliminar = document.createElement('button');
    btnEliminar.classList.add('btn', 'btn-danger');
    btnEliminar.textContent = 'Eliminar';

   
    btnEliminar.addEventListener('click', () => item.remove());
    btnComprar.addEventListener('click', () => alert(`Has comprado un ${nombreInp}`));

  
    item.appendChild(div2);
    div2.appendChild(img);
    div2.appendChild(div3);
    div3.appendChild(h3);
    div3.appendChild(h4);
    div3.appendChild(h4modelo);
    div3.appendChild(h4km);
    div3.appendChild(h2);
    div3.appendChild(div4);
    div4.appendChild(btnComprar);
    div4.appendChild(btnEliminar);

    return item;
}


form.addEventListener('submit', (e) => {
    e.preventDefault();

    const fotoInp = fotoUrl.value.trim();
    const nombreInp = nombreCar.value.trim();
    const marcaInp = marcaCar.value.trim();
    const modeloInp = modeloCar.value.trim();
    const kmInp = kmCar.value.trim();
    const precioInp = precioCar.value.trim();

    if (!fotoInp || !nombreInp || !marcaInp || !modeloInp || !kmInp || !precioInp) {
        alert('No se puede crear una tarjeta vacía');
    } else {
        const newCard = createVehicleCard(fotoInp, nombreInp, marcaInp, modeloInp, kmInp, precioInp);
        contCards.appendChild(newCard);

        fotoUrl.value = "";
        nombreCar.value = "";
        marcaCar.value = "";
        modeloCar.value = "";
        kmCar.value = "";
        precioCar.value = "";
    }
});
