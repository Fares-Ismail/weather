let inputSearch = document.getElementById("inputSearch");
let inputBtn = document.getElementById("inputBtn");

inputSearch.addEventListener("input", function (e) {
  getWeather();
});
async function getWeather() {
  if (inputSearch.value === "") {
    return;
  }
  try {
    let weather = await fetch(
      `https://api.weatherapi.com/v1/forecast.json?key=9d3f8b8e97484086af2163320250211&q=${inputSearch.value}&days=3`
    );
    if (weather.error) {
      console.log("ERROR");
      return;
    }
    weather = await weather.json();

    displayWeather(weather);
  } catch (error) {
    console.log("error weather");
  }
}

function displayWeather(weather) {
  let date = new Date(weather.forecast.forecastday[0].date);
  let dateDay = date.toLocaleDateString("en-US", { weekday: "long" });
  let dateMonth = date.toLocaleDateString("en-US", {
    day: "numeric",
    month: "long",
  });
  let cartona = "";
  cartona = `
        <div class="col-lg-4 px-lg-0">
      <div class="card mb-5 h-100 border-0">
  <div class="card-header d-flex justify-content-between">
    <span>${dateDay}</span>
    <span>${dateMonth}</span>
  </div>
  <div class="card-body">
    <h2 class="card-title">${weather.location.name}</h2>
    <div class="weather-degree">
      <span>${weather.current.temp_c}°C</span>
    </div>
    <div>
      <img src="https:${weather.current.condition.icon}" alt="" class="d-block">
    </div>
    <div class="weather-state">
      <span class="my-4">${weather.current.condition.text}</span>
    </div>
    <div class="d-flex column-gap-3">
      <div class="d-flex column-gap-1">
        <img src="./images/icon-umberella.png" alt="">
        <span>${weather.forecast.forecastday[0].day.daily_chance_of_rain}%</span>
      </div>
      <div class="d-flex column-gap-1">
        <img src="./images/icon-wind.png" alt="">
        <span>${weather.forecast.forecastday[0].day.maxwind_kph}km/h</span>
      </div>
      <div class="d-flex column-gap-1">
        <img src="./images/icon-compass.png" alt="">
        <span>${weather.current.wind_dir}</span>
      </div>
    </div>
  </div>
</div>
    </div>
    `;

  for (let i = 1; i < 3; i++) {
    date = new Date(weather.forecast.forecastday[i].date);
    dateDay = date.toLocaleDateString("en-US", { weekday: "long" });
    cartona += `
          <div class="col-lg-4 px-lg-0">
      <div class="card mb-5 text-center h-100 border-0">
  <div class="card-header d-flex justify-content-center">
    <span>${dateDay}</span>
  </div>
  <div class="card-body d-flex flex-column align-items-center pt-5">
    <div>
      <img src="${weather.forecast.forecastday[i].day.condition.icon}" alt="" class="d-block">
    </div>
    <div class="weather-degree-next">
      <span>${weather.forecast.forecastday[i].day.maxtemp_c}°C</span>
      <span>${weather.forecast.forecastday[i].day.mintemp_c}°</span>
    </div>
    <div class="weather-state">
      <span class="my-4">${weather.forecast.forecastday[i].day.condition.text}</span>
    </div>
  </div>
</div>
    </div>
       `;
  }
  document.getElementById("row").innerHTML = cartona;
}

window.addEventListener("load", function () {
  if (navigator.geolocation) {
    navigator.geolocation.getCurrentPosition(successCallback, errorCallback);
  } else {
    console.log("Geolocation not supported.");
  }
});

function successCallback(position) {
  let lat = position.coords.latitude;
  let lon = position.coords.longitude;
  getWeatherByLocation(lat, lon);
}

function errorCallback(error) {
  console.log("Error location:", error.message);
  getWeatherByCity("Cairo");
}
async function getWeatherByLocation(lat, lon) {
  try {
    let res = await fetch(
      `https://api.weatherapi.com/v1/forecast.json?key=9d3f8b8e97484086af2163320250211&q=${lat},${lon}&days=3`
    );
    let weather = await res.json();
    displayWeather(weather);
  } catch (err) {
    console.error("Error location weather:", err);
  }
}