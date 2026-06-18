const apiKey = "016c994856244436986125616261806";

const citySelect = document.getElementById("citySelect");
const button = document.getElementById("getWeatherBtn");

const temp = document.getElementById("temp");
const condition = document.getElementById("condition");
const icon = document.getElementById("icon");
const error = document.getElementById("error");

button.addEventListener("click", getWeather);

function getWeather() {
  const city = citySelect.value;

  const url = `https://api.weatherapi.com/v1/current.json?key=${apiKey}&q=${city}`;

  fetch(url)
    .then(response => response.json())
    .then(data => {

      if (data.error) {
        error.textContent = "City not found!";
        return;
      }

      error.textContent = "";

      temp.textContent = `Temperature: ${data.current.temp_c}°C`;
      condition.textContent = `Condition: ${data.current.condition.text}`;
      icon.src = "https:" + data.current.condition.icon;
    })
    .catch(() => {
      error.textContent = "Something went wrong!";
    });
}