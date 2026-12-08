document.addEventListener('DOMContentLoaded', solve);

function solve() {
    const addBtn = document.querySelector('form');
    const textRef = document.getElementById('newItemText');
    const valueRef = document.getElementById('newItemValue');

    addBtn.addEventListener('submit', addItem);
    
    function addItem(e) {
        e.preventDefault();
        const textValue = textRef.value;
        const value = valueRef.value;
        const selectref = document.getElementById('menu');
        const option = document.createElement('option');
        option.textContent = textValue;
        option.value = value;
        selectref.appendChild(option);

        textRef.value = '';
        valueRef.value = '';
    }
}