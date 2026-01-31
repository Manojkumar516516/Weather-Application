// 1. Store your OpenWeather API key
const apiKey = "117334e8484bacbf316cf958d1c3bc24";

function updateWeather() {
    // 2. Get city name from input
    const city = document.getElementById("cityInput").value;

    // 3. Check if city is empty
    if (city === "") {
        alert("Please enter a city name");
        return;
    }

    // 4. Create OpenWeather API URL
        const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;


    // 5. Fetch data from API
    fetch(url)
        .then(function (response) {
            return response.json();
        })
        .then(function (data) {

            // 6. Update temperature
            document.getElementById("temperature").innerText =
                data.main.temp + " °C";

            // 7. Update weather condition
            document.getElementById("description").innerText =
                data.weather[0].main;

            // 8. Update city name
            document.getElementById("cityName").innerText =
                "City: " + data.name;
        })
        .catch(function () {
            alert("City not found!");
        });
}
