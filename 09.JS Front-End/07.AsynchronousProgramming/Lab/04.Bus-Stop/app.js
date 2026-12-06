async function getInfo() {
    const stopId = document.getElementById('stopId').value.trim();
    const busNameRef = document.getElementById('stopName');
    const busUlRef = document.getElementById('buses');
    const url = `http://localhost:3030/jsonstore/bus/businfo/${stopId}`;

    try {
        const response = await fetch(url);

        // if (!response.ok) {
        //     busNameRef.textContent = `Error: ${response.status} (Not Found)`;
        //     return;
        // }

        const data = await response.json();
        busNameRef.textContent = `${data.name}`;
        busUlRef.innerHTML = '';
        
        const entries = Object.entries(data.buses);

        for (const [busNumber, timeLeft] of entries) {
            const li = document.createElement('li');
            li.textContent = `Bus ${busNumber} arrives in ${timeLeft} minutes`;
            busUlRef.appendChild(li);
        }
    } catch (error) {
        busNameRef.textContent = `Error`;
    }
}