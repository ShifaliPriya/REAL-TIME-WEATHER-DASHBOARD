const API_KEY = "YOUR_API_KEY";

const cityInput = document.getElementById("cityInput");
const searchBtn = document.getElementById("searchBtn");

const weatherCard = document.getElementById("weatherCard");
const errorMessage = document.getElementById("errorMessage");

const cityName = document.getElementById("cityName");
const temperature = document.getElementById("temperature");
const feelsLike = document.getElementById("feelsLike");
const humidity = document.getElementById("humidity");
const windSpeed = document.getElementById("windSpeed");
const condition = document.getElementById("condition");

async function getWeather(city) {
    try {
        errorMessage.textContent = "";
        weatherCard.style.display = "none";

        const url =
            `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(city)}&units=metric&appid=${API_KEY}`;

        const response = await fetch(url);

        /*
           HTTP errors do not automatically throw exceptions.
           We check the status manually.
        */
        if (!response.ok) {
            throw new Error("City not found.");
        }

        const data = await response.json();

        displayWeather(data);

    } catch (error) {
        errorMessage.textContent = error.message;
    }
}

function displayWeather(data) {
    /*
       Example JSON structure:

       data.main.temp
       data.main.feels_like
       data.main.humidity
       data.wind.speed
       data.weather[0].description
    */

    cityName.textContent =
        `${data.name}, ${data.sys.country}`;

    temperature.textContent =
        `${data.main.temp} °C`;

    feelsLike.textContent =
        `${data.main.feels_like} °C`;

    humidity.textContent =
        `${data.main.humidity}%`;

    windSpeed.textContent =
        `${data.wind.speed} m/s`;

    condition.textContent =
        data.weather[0].description;

    weatherCard.style.display = "block";
}

searchBtn.addEventListener("click", () => {
    const city = cityInput.value.trim();

    if (!city) {
        errorMessage.textContent =
            "Please enter a city name.";
        return;
    }

    getWeather(city);
});

cityInput.addEventListener("keypress", (event) => {
    if (event.key === "Enter") {
        searchBtn.click();
    }
});