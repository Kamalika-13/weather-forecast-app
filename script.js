// ✅ Replace with your OpenWeatherMap API key
const apiKey = "63e5e29bffdf74a0c96f9409e4045cff";  

const searchBtn = document.getElementById("searchBtn");
const cityInput = document.getElementById("cityInput");
const forecastDiv = document.getElementById("forecast");

// 🔍 When user clicks search
searchBtn.addEventListener("click", () => {
  const city = cityInput.value.trim();
  if (city !== "") {
    getWeather(city);
    getForecast(city);
  }
});

// 🌦️ Fetch current weather
async function getWeather(city) {
  try {
    const res = await fetch(
      `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`
    );
    const data = await res.json();

    if (data.cod !== 200) {
      document.getElementById("cityName").innerText = "City not found!";
      document.getElementById("temperature").innerText = "-- °C";
      document.getElementById("description").innerText = "--";
      return;
    }

    // ✅ Fill weather data
    document.getElementById("cityName").innerText = data.name;
    document.getElementById("temperature").innerText = `${data.main.temp} °C`;
    document.getElementById("description").innerText =
      data.weather[0].description;

    // 🌡️ Today’s Highlights
    document.getElementById("humidity").innerText = data.main.humidity;
    document.getElementById("wind").innerText = data.wind.speed;
    document.getElementById("clouds").innerText = data.clouds.all;
    document.getElementById("pressure").innerText = data.main.pressure;
    document.getElementById("sunrise").innerText = new Date(
      data.sys.sunrise * 1000
    ).toLocaleTimeString();
    document.getElementById("sunset").innerText = new Date(
      data.sys.sunset * 1000
    ).toLocaleTimeString();
  } catch (error) {
    console.error("⚠️ Error fetching weather:", error);
  }
}

// 📅 Fetch 5-day forecast (every 3 hours → pick one per day)
async function getForecast(city) {
  try {
    const res = await fetch(
      `https://api.openweathermap.org/data/2.5/forecast?q=${city}&appid=${apiKey}&units=metric`
    );
    const data = await res.json();

    forecastDiv.innerHTML = ""; // Clear previous forecast

    if (data.cod !== "200") {
      forecastDiv.innerHTML = "<p>No forecast available</p>";
      return;
    }

    // Pick one forecast per day (12:00 noon)
    const dailyData = data.list.filter(item =>
      item.dt_txt.includes("12:00:00")
    );

    dailyData.slice(0, 4).forEach(day => {
      const date = new Date(day.dt * 1000);
      const options = { weekday: "long" };
      const dayName = date.toLocaleDateString(undefined, options);

      const temp = `${Math.round(day.main.temp)} °C`;
      const icon = day.weather[0].icon;

      const forecastEl = document.createElement("div");
      forecastEl.classList.add("forecast-day");
      forecastEl.innerHTML = `
        <p>${dayName}</p>
        <img src="https://openweathermap.org/img/wn/${icon}@2x.png" alt="">
        <p>${temp}</p>
      `;
      forecastDiv.appendChild(forecastEl);
    });
  } catch (error) {
    console.error("⚠️ Error fetching forecast:", error);
  }
}
