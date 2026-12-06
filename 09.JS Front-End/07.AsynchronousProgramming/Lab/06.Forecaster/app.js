function attachEvents() {
    const hiddenDiv = document.getElementById('forecast');
    const currentDiv = document.getElementById('current');
    const upcomingDiv = document.getElementById('upcoming');

    document.getElementById('submit').addEventListener('click', getWeather);

    async function getWeather() {

        try {
            const locationInput = document.getElementById('location').value.trim();

            const response = await fetch(`http://localhost:3030/jsonstore/forecaster/locations`);
            const locations = await response.json();
            const location = locations.find(l => l.name === locationInput);

            if (!location) {
                throw new Error('Location not found');
            }

            const code = location.code;

            const currentResponse = await fetch(`http://localhost:3030/jsonstore/forecaster/today/${code}`);
            const currentData = await currentResponse.json();

            const upcomingResponse = await fetch(`http://localhost:3030/jsonstore/forecaster/upcoming/${code}`);
            const upcomingData = await upcomingResponse.json();

            currentDiv.querySelectorAll('.forecasts').forEach(el => el.remove());
            upcomingDiv.querySelectorAll('.forecast-info').forEach(el => el.remove());

            const currentForecast = document.createElement('div');
            currentForecast.classList.add('forecasts');

            const symbol = document.createElement('span');
            symbol.classList.add('condition', 'symbol');
            symbol.textContent = getSymbol(currentData.forecast.condition);

            const temperatures = document.createElement('span');
            temperatures.classList.add('forecast-data');
            temperatures.textContent = `${currentData.forecast.low}°/${currentData.forecast.high}°`;

            const condition = document.createElement('span');
            condition.classList.add('forecast-data');
            condition.textContent = currentData.forecast.condition;

            currentForecast.appendChild(symbol);
            currentForecast.appendChild(temperatures);
            currentForecast.appendChild(condition);

            currentDiv.appendChild(currentForecast);

            for (const day of upcomingData.forecast) {
                const dayForecast = document.createElement('div');
                dayForecast.classList.add('forecast-info');

                const symbol = document.createElement('span');
                symbol.classList.add('condition', 'symbol');
                symbol.textContent = getSymbol(day.condition);

                const temperatures = document.createElement('span');
                temperatures.classList.add('forecast-data');
                temperatures.textContent = `${day.low}°/${day.high}°`;

                const condition = document.createElement('span');
                condition.classList.add('forecast-data');
                condition.textContent = day.condition;

                dayForecast.appendChild(symbol);
                dayForecast.appendChild(temperatures);
                dayForecast.appendChild(condition);

                upcomingDiv.appendChild(dayForecast);
            }

            hiddenDiv.style.display = 'block';

        } catch (error) {
            currentDiv.innerHTML = '';
            upcomingDiv.innerHTML = '';
            hiddenDiv.style.display = 'block';
            hiddenDiv.innerHTML = 'Error';
        }
    }


    function getSymbol(condition) {
        const symbols = {
            'Sunny': '☀',
            'Partly sunny': '⛅',
            'Overcast': '☁',
            'Rain': '☂',
            'Degrees': '°'
        };

        return symbols[condition];
    }
}

attachEvents();