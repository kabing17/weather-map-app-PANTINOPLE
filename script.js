const OPENWEATHER_API_KEY = CONFIG.OPENWEATHER_API_KEY;

const searchBtn = document.getElementById("searchBtn");
const cityInput = document.getElementById("cityInput");
const weatherResult = document.getElementById("weatherResult");
const mapDiv = document.getElementById("map");

let map;
let marker;

// --- Google Maps init (called by the Maps script callback) ---
function initMap() {
    map = new google.maps.Map(mapDiv, {
        center: { lat: 0, lng: 0 },
        zoom: 2,
    });
}

// --- Event listeners ---
searchBtn.addEventListener("click", handleSearch);

cityInput.addEventListener("keydown", (e) => {
    if (e.key === "Enter") handleSearch();
});

// --- Main handler ---
function handleSearch() {
    const city = cityInput.value.trim();

    if (!city) {
        showError("Please enter a city name.");
        return;
    }

    getWeather(city);
}

// --- Fetch weather data ---
async function getWeather(city) {
    weatherResult.innerHTML = `<p>Loading...</p>`;

    try {
        const response = await fetch(
            `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(city)}&appid=${OPENWEATHER_API_KEY}&units=metric`
        );

        if (response.status === 404) {
            throw new Error(`City "${city}" not found. Please check the spelling.`);
        }

        if (!response.ok) {
            throw new Error(`Network error: ${response.status} ${response.statusText}`);
        }

        const data = await response.json();

        // Guard against incomplete data
        if (!data.main || !data.weather || !data.coord) {
            throw new Error("Incomplete data received from the weather service.");
        }

        displayWeather(data);
        showMap(data.coord.lat, data.coord.lon, data.name);

    } catch (error) {
        // Distinguish network failure from API errors
        if (error instanceof TypeError) {
            showError("Network error. Please check your internet connection.");
        } else {
            showError(error.message);
        }
        hideMap();
    }
}

// --- Display weather card ---
function displayWeather(data) {
    const { name, sys, main, weather } = data;
    const country = sys?.country ?? "";
    const temp = main?.temp ?? "N/A";
    const description = weather?.[0]?.description ?? "N/A";
    const icon = weather?.[0]?.icon
        ? `<img src="https://openweathermap.org/img/wn/${weather[0].icon}@2x.png" alt="${description}">`
        : "";

    weatherResult.innerHTML = `
        <div class="weather-card">
            ${icon}
            <h2>${name}${country ? ", " + country : ""}</h2>
            <p class="temp">${temp} °C</p>
            <p>${description}</p>
            <p>Humidity: ${main?.humidity ?? "N/A"}%</p>
            <p>Wind: ${data.wind?.speed ?? "N/A"} m/s</p>
        </div>
    `;
}

// --- Show/update map ---
function showMap(lat, lon, cityName) {
    if (!map) return; // Maps API not loaded yet

    const position = { lat, lng: lon };

    mapDiv.style.display = "block";
    map.setCenter(position);
    map.setZoom(11);

    if (marker) {
        marker.setPosition(position);
        marker.setTitle(cityName);
    } else {
        marker = new google.maps.Marker({
            position,
            map,
            title: cityName,
        });
    }
}

// --- Hide map on error ---
function hideMap() {
    mapDiv.style.display = "none";
    if (marker) marker.setMap(null);
    marker = null;
}

// --- Show error message ---
function showError(message) {
    weatherResult.innerHTML = `<p class="error-msg">⚠ ${message}</p>`;
}
