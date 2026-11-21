const contador = document.querySelector('#contador');
const botones = document.querySelectorAll('.agregar');

let cantidad = 0;

botones.forEach((botton) =>{
    botton.addEventListener('click', ()=> {
        cantidad = cantidad +1;
        contador.textContent = cantidad;
    });
});