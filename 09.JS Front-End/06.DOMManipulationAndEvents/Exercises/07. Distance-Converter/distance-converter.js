document.addEventListener('DOMContentLoaded', solve);

function solve() {
    const button = document.getElementById('convert').addEventListener('click', convert);
    const inputUnitsRef = document.getElementById('inputUnits');
    const outputUnitsRef = document.getElementById('outputUnits');
    const output = document.getElementById('outputDistance');

    function convert(e) {
        e.preventDefault();
        const input = Number(document.getElementById('inputDistance').value);

        const conversionRates = {
            km: 1000,
            m: 1,
            cm: 0.01,
            mm: 0.001,
            mi: 1609.34,
            yrd: 0.9144,
            ft: 0.3048,
            in: 0.0254
        };

        const inputUnit = inputUnitsRef.value;
        const outputUnit = outputUnitsRef.value;

        const meters = input * conversionRates[inputUnit];
        const result = meters / conversionRates[outputUnit];

        output.value = result;
    }
}