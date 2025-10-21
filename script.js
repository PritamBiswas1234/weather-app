async function getWeather() {
  const city = document.getElementById("cityInput").value.trim();
  const resultDiv = document.getElementById("weatherResult");

  if (!city) {
    resultDiv.innerHTML = "<p class='error'>Please enter a city name!</p>";
    return;
  }

  try {
    const response = await fetch(`https://wttr.in/${city}?format=j1`);
    const data = await response.json();

    if (!data.current_condition) {
      resultDiv.innerHTML = "<p class='error'>City not found!</p>";
      return;
    }

    const weather = data.current_condition[0];
    const desc = weather.weatherDesc[0].value;

    const html = `
      <h2>${city.toUpperCase()}</h2>
      <p><strong>${weather.temp_C}°C</strong></p>
      <p>${desc}</p>
      <p>Humidity: ${weather.humidity}%</p>
      <p>Wind: ${weather.windspeedKmph} km/h</p>
    `;
    resultDiv.innerHTML = html;
  } catch (error) {
    resultDiv.innerHTML = "<p class='error'>Unable to fetch weather data.</p>";
  }
}
