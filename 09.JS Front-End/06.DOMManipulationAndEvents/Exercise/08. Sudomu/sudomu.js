
document.addEventListener('DOMContentLoaded', solve);

function solve() {

    const form = document.querySelector('#solutionCheck');
    const table = document.querySelector('table');
    const inputs = document.querySelectorAll('td input');
    const check = document.querySelector('#check');

    form.addEventListener('submit', onSubmit);

    function onSubmit(e) {

        e.preventDefault();

        const numbers = [];

        inputs.forEach(input => {
            numbers.push(Number(input.value));
        });

        let isCorrect = true;

        for (let i = 0; i < 3; i++) {

            const row = numbers.slice(i * 3, i * 3 + 3);

            if (new Set(row).size !== 3) {
                isCorrect = false;
            }

        }

        for (let i = 0; i < 3; i++) {

            const column = [
                numbers[i],
                numbers[i + 3],
                numbers[i + 6]
            ];

            if (new Set(column).size !== 3) {
                isCorrect = false;
            }

        }

        if (isCorrect) {
            table.style.border = '2px solid green';
            check.textContent = 'Success!';
        } else {
            table.style.border = '2px solid red';
            check.textContent = 'Keep trying...';
        }

    }

    form.addEventListener('reset', clean);

    function clean() {
        check.textContent = '';
        table.style.border = '';
    }
}
