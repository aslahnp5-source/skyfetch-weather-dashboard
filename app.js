async function getWeather(city) {

    const apiKey = "13fac1e372f2dd1960941e3c67dd8b0a";
    const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;

    try {
        const response = await axios.get(url);
        displayWeather(response.data);

    } catch (error) {
        console.error("Error fetching weather:", error);
        showError("City not found or API error");
    }
}

function displayWeather(data) {
    document.getElementById("weather-display").innerHTML =
        `<h2>${data.name}</h2>
         <p>Temperature: ${data.main.temp}°C</p>
         <p>Weather: ${data.weather[0].description}</p>`;
}

function showError(message) {
    document.getElementById("weather-display").innerHTML =
        `<p style="color:red;">${message}</p>`;
}

document.getElementById("search-btn").addEventListener("click", function () {
    const city = document.getElementById("city-input").value.trim();

    if (city === "") {
        showError("Please enter a city name");
        return;
    }

    getWeather(city);
});