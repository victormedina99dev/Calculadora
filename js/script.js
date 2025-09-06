//Selecciona el input del display de la calculadora y todos los botones de la página.

const display = document.querySelector('#display');
const buttons = document.querySelectorAll('button');

buttons.forEach(btn => {
    btn.addEventListener('click', () => {
        if (btn.id === '=') {
            display.value = eval(display.value);
        } else if (btn.id === 'c') {
            display.value = '';
        } else if (btn.id === 'delete') {
            display.value = display.value.slice(0, -1);
        } else {
            display.value += btn.id;
        }
    });
});