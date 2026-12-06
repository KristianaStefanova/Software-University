function solve() {
    const departRef = document.querySelector('#depart');
    const arriveRef = document.querySelector('#arrive');
    const infoRef = document.querySelector('.info');
    let stopId = 'depot';
    let stopName = '';
    
    async function depart() {
        try {
            const response = await fetch(`http://localhost:3030/jsonstore/bus/schedule/${stopId}`);
            const data = await response.json();
            stopId = data.next;
            stopName = data.name;
            
            infoRef.textContent = `Next stop ${stopName}`;
            departRef.disabled = true;
            arriveRef.disabled = false;
        } catch (error) {
            infoRef.textContent = 'Error';
            departRef.disabled = true;
            arriveRef.disabled = true;
        }
    }

    function arrive() {
        infoRef.textContent = `Arriving at ${stopName}`;
        departRef.disabled = false;
        arriveRef.disabled = true;
    }

    return {
        depart,
        arrive
    };
}

let result = solve();