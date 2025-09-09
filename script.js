const apiKey = "c83c52e4af5f45b5bb9153941250909";

async function getWeather() {
  const location = document.getElementById("locationInput").value;
  const resultDiv = document.getElementById("weatherResult");

  if (!location) {
    resultDiv.innerHTML = "<p>Please enter a location.</p>";
    return;
  }

  const url = `http://api.weatherapi.com/v1/current.json?key=${apiKey}&q=${location}&aqi=yes`;

  try {
    const response = await fetch(url);
    const data = await response.json();

    if (data.error) {
      resultDiv.innerHTML = `<p>${data.error.message}</p>`;
    } else {
      const { name, country } = data.location;
      const { temp_c, condition, humidity, wind_kph } = data.current;

      resultDiv.innerHTML = `
        <h2>${name}, ${country}</h2>
        <p><strong>Temperature:</strong> ${temp_c}°C</p>
        <p><strong>Condition:</strong> ${condition.text}</p>
        <img src="${condition.icon}" alt="${condition.text}" />
        <p><strong>Humidity:</strong> ${humidity}%</p>
        <p><strong>Wind:</strong> ${wind_kph} kph</p>
      `;
    }
  } catch (error) {
    resultDiv.innerHTML = `<p>Error fetching weather data.</p>`;
  }
}