document.addEventListener('DOMContentLoaded', () => {
    const apiKey = 'ebd039f839778472511e025eae855510';
    const searchButton = document.querySelector('.search-button');
    const searchInput = document.querySelector('.search-input');

    // Set default city
    const defaultCity = "Greater Noida";

    // Fetch weather and forecast for default city on page load
    getWeather(defaultCity);
    getForecast(defaultCity);

    searchButton.addEventListener('click', () => {
        const city = searchInput.value;
        if (city) {
            getWeather(city);
            getForecast(city);
        }
    });

    // Add event listener for 'Enter' key press
    searchInput.addEventListener('keydown', (event) => {
        if (event.key === 'Enter') {
            const city = searchInput.value;
            if (city) {
                getWeather(city);
                getForecast(city);
            }
        }
    });

    // Function to update time and date
    function updateTime() {
        const now = new Date();
        const hours = now.getHours();
        const minutes = now.getMinutes();
        const day = now.getDate();
        const month = now.getMonth() + 1; // Months are zero-based
        const year = now.getFullYear();
        const weekdays = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
        const dayName = weekdays[now.getDay()];

        document.getElementById('time').innerText = `${hours % 12 || 12}:${minutes < 10 ? '0' : ''}${minutes} ${hours >= 12 ? 'PM' : 'AM'}`;
        document.getElementById('date').innerText = `${dayName}, ${month}/${day}/${year}`;
    }
    setInterval(updateTime, 1000); // Update every second
    updateTime(); // Initial call to display the current time immediately

    async function getWeather(city) {
        const apiUrl = `https://api.openweathermap.org/data/2.5/weather?units=metric&q=${city}&appid=${apiKey}`;

        try {
            const response = await fetch(apiUrl);
            if (!response.ok) {
                throw new Error('City not found');
            }
            const data = await response.json();
            displayWeather(data);
        } catch (error) {
            console.error('Error fetching weather data:', error);
            alert('Error fetching weather data. Please try again.');
        }
    }

    async function getForecast(city) {
        const apiUrl = `https://api.openweathermap.org/data/2.5/forecast?units=metric&q=${city}&appid=${apiKey}`;

        try {
            const response = await fetch(apiUrl);
            if (!response.ok) {
                throw new Error('City not found');
            }
            const data = await response.json();
            displayForecast(data);
        } catch (error) {
            console.error('Error fetching forecast data:', error);
            alert('Error fetching forecast data. Please try again.');
        }
    }

    function displayWeather(data) {
        document.querySelector('.temp').textContent = `${data.main.temp}°C`;
        document.querySelector('.city').textContent = data.name;
        document.querySelector('.weather-icon').src = `https://openweathermap.org/img/wn/${data.weather[0].icon}@2x.png`;
        document.querySelector('#current-weather-items').innerHTML = `
            <div class="weather-items">
                <div>Humidity</div>
                <div>${data.main.humidity}%</div>
            </div>
            <div class="weather-items">
                <div>Pressure</div>
                <div>${data.main.pressure} hPa</div>
            </div>
            <div class="weather-items">
                <div>Wind Speed</div>
                <div>${data.wind.speed} m/s</div>
            </div>
        `;
    }

    function displayForecast(data) {
        const forecastContainer = document.querySelector('.weather-forecast');
        forecastContainer.innerHTML = '';

        // Get the current day index
        const weekdays = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
        const today = new Date().getDay(); // Get current day index (0: Sunday, 6: Saturday)

        // Filter data to get forecast data every 3 hours, this gives us forecasts for 5 days with intervals
        const dailyData = data.list.filter(reading => reading.dt_txt.includes("12:00:00"));

        // Loop through the daily forecast data
        dailyData.forEach((day, index) => {
            // Get the day name from weekdays array based on today + index (to show full week)
            const forecastDay = (today + index + 1) % 7; // Wrap around the week (0 to 6)
            const dayName = weekdays[forecastDay];

            forecastContainer.innerHTML += `
                <div class="weather-forecast-item">
                    <div class="day">${dayName}</div>
                    <img src="https://openweathermap.org/img/wn/${day.weather[0].icon}@2x.png" alt="weather-icon" class="w-icon">
                    <div class="temp">Temp - ${day.main.temp}°C</div>
                </div>
            `;
        });
    }
});
