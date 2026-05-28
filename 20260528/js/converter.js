const tempInput = document.getElementById('temperature');
const fromUnit = document.getElementById('from-unit');
const toUnit = document.getElementById('to-unit');
const resultValue = document.getElementById('result-value');
const resultUnit = document.getElementById('result-unit');

function convertTemperature() {
    let temp = parseFloat(tempInput.value);
    if (isNaN(temp)) {
        resultValue.textContent = "--";
        return;
    }

    let from = fromUnit.value;
    let to = toUnit.value;
    let tempInC;

    // 1. Convertir cualquier unidad de origen a Celsius
    if (from === 'C') tempInC = temp;
    else if (from === 'F') tempInC = (temp - 32) * 5 / 9;
    else if (from === 'K') tempInC = temp - 273.15;

    // 2. Convertir de Celsius a la unidad de destino
    let result = tempInC;
    if (to === 'C') result = tempInC;
    else if (to === 'F') result = (tempInC * 9 / 5) + 32;
    else if (to === 'K') result = tempInC + 273.15;

    // 3. Imprimir el resultado redondeado a un decimal
    resultValue.textContent = result.toFixed(1);
    resultUnit.textContent = to === 'K' ? 'K' : `°${to}`;
}

// Escuchar los eventos de entrada y cambio en los selectores
tempInput.addEventListener('input', convertTemperature);
fromUnit.addEventListener('change', convertTemperature);
toUnit.addEventListener('change', convertTemperature);