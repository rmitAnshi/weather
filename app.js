// Your API key (NOTE: exposed in frontend)
const API_KEY = "7da5e1ab642049c59bf22020260302";
const BASE_URL = "https://api.weatherapi.com/v1/current.json";

const cityInput = document.getElementById("cityInput");
const searchBtn = document.getElementById("searchBtn");
const statusEl = document.getElementById("status");
const card = document.getElementById("weatherCard");

// Varibles for the weather card
const placeNameEl = document.getElementById("placeName");
const localTimeEl = document.getElementById("localTime");
const iconEl = document.getElementById("weatherIcon");
const tempEl = document.getElementById("temp");
const conditionEl = document.getElementById("condition");
const feelsLikeEl = document.getElementById("feelsLike");
const humidityEl = document.getElementById("humidity");
const windEl = document.getElementById("wind");
const pm25El = document.getElementById("pm25");

 // Function to set the status of the weather app
function setStatus(msg, isError = false) {
  statusEl.textContent = msg;
  statusEl.classList.toggle("error", isError);
}

// Function to set the loading state of the search button
function setLoading(isLoading) {
  searchBtn.disabled = isLoading;
  searchBtn.textContent = isLoading ? "Loading..." : "Search";
}

// Function to show the weather card
function showCard(show) {
  card.style.display = show ? "block" : "none";
}
// Function to safely display the text
function safeText(value, fallback = "—") {
  return (value === null || value === undefined || value === "") ? fallback : String(value);
}

// Function to fetch the weather data from the API
async function fetchWeather(city) {
  const url = new URL(BASE_URL);
  url.searchParams.set("key", API_KEY);
  url.searchParams.set("q", city);
  url.searchParams.set("aqi", "yes");

  const res = await fetch(url.toString());
  const data = await res.json();

  if (!res.ok || data?.error) {
    const msg = data?.error?.message || `Request failed (${res.status})`;
    throw new Error(msg);
  }
  return data;
}

// Function to render the weather data
function renderWeather(data) {
  const location = data.location;
  const current = data.current;

  placeNameEl.textContent = `${safeText(location.name)}, ${safeText(location.country)}`;
  localTimeEl.textContent = `Local time: ${safeText(location.localtime)}`;
// Function to set the icon of the weather card
  const iconUrl = current?.condition?.icon
    ? (current.condition.icon.startsWith("http") ? current.condition.icon : `https:${current.condition.icon}`)
    : "";
// Function to set the icon of the weather card
  if (iconUrl) {
    iconEl.src = iconUrl;
    iconEl.style.display = "block";
  } else {
    iconEl.style.display = "none";
  }
// Function to set the temperature of the weather card
  tempEl.textContent = `${safeText(current.temp_c)}°C`;
// Function to set the condition of the weather card
  conditionEl.textContent = safeText(current?.condition?.text);

// Function to set the feels like temperature of the weather card
  feelsLikeEl.textContent = `${safeText(current.feelslike_c)}°C`; 

// Function to set the humidity of the weather card
  humidityEl.textContent = `${safeText(current.humidity)}%`;
  windEl.textContent = `${safeText(current.wind_kph)} kph (${safeText(current.wind_dir)})`;
// Function to set the air quality of the weather card
  const airQuality = current?.air_quality?.pm2_5;
  pm25El.textContent = airQuality !== undefined ? `${airQuality.toFixed(1)} µg/m³` : "N/A";

  showCard(true);
}

// Function to handle the search event
async function handleSearch() {
  const city = cityInput.value.trim();
  if (!city) {
    setStatus("Please enter a city name.", true);
    showCard(false);
    return;
  }
// Function to set the loading state of the search button
  setLoading(true);
  setStatus(`Fetching weather for "${city}"...`);
  showCard(false);

  try {
    const data = await fetchWeather(city);
    // Function to render the weather data
    renderWeather(data);
    setStatus("Successfully!");
  } catch (err) {
    setStatus(err.message || "Something went wrong.", true);
  } finally {
    setLoading(false);
  }
}
// Function to add event listener to the search button
searchBtn.addEventListener("click", handleSearch);

cityInput.addEventListener("keydown", (e) => {
  if (e.key === "Enter") handleSearch();
});

// Bee cursor effect
const beeCursor = document.getElementById("beeCursor");
let mouseX = 0;
let mouseY = 0;
let beeX = 0;
let beeY = 0;

document.addEventListener("mousemove", (e) => {
  mouseX = e.clientX;
  mouseY = e.clientY;
});

function animateBee() {
  // Smooth following effect with easing
  beeX += (mouseX - beeX) * 0.15;
  beeY += (mouseY - beeY) * 0.15;
  
  beeCursor.style.left = `${beeX}px`;
  beeCursor.style.top = `${beeY}px`;
  
  requestAnimationFrame(animateBee);
}

// Start the animation
animateBee();

// Launch screen effect
const launchScreen = document.getElementById("launchScreen");

window.addEventListener("load", () => {
  // Hide launch screen after 2.5 seconds
  setTimeout(() => {
    launchScreen.classList.add("hidden");
    // Remove from DOM after animation completes
    setTimeout(() => {
      launchScreen.style.display = "none";
    }, 600);
  }, 2500);
});