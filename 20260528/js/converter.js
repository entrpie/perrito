const tempInput = document.getElementById('tempInput');
const fromUnit = document.getElementById('fromUnit');
const toUnit = document.getElementById('toUnit');
const resultValue = document.getElementById('resultValue');

function calcular() {
    let valor = parseFloat(tempInput.value);
    if (isNaN(valor)) { resultValue.innerText = '--'; return; }
    
    let de = fromUnit.value;
    let a = toUnit.value;
    let tempEnC = valor;

    // Convertir todo a Celsius primero
    if (de === 'F') tempEnC = (valor - 32) * 5 / 9;
    if (de === 'K') tempEnC = valor - 273.15;

    // De Celsius al destino
    let final = tempEnC;
    if (a === 'F') final = (tempEnC * 9 / 5) + 32;
    if (a === 'K') final = tempEnC + 273.15;

    resultValue.innerText = final.toFixed(1) + ' °' + a;
}

tempInput.addEventListener('input', calcular);
fromUnit.addEventListener('change', calcular);
toUnit.addEventListener('change', calcular);