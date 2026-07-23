
const apiKey = 'e317e5ef573f4604b43172750260806';


const apiUrl = 'https://api.weatherapi.com/v1/current.json';



const cityInput = document.getElementById('city-input');

/* Find the "Get Weather" button */
const getWeatherButton = document.getElementById('get-weather');

/* Find the section where we'll display results */
const weatherSection = document.getElementById('weather');


/* async means this function will use await inside */
async function fetchWeather(city) {
  

  /* Add the city name and API key as query parameters */
  const url = `${apiUrl}?key=${apiKey}&q=${city}&aqi=no`;
  
  try {
    
    /* fetch() returns a Promise; await waits for it to complete */
    const response = await fetch(url);
    
   
    /* response.ok is true if status code is 200-299 */
    if (!response.ok) {
      /* If the city is not found or there's an error, throw an error */
      throw new Error('City not found. Please check the spelling.');
    }
   
    /* await waits for the response to be converted to JavaScript object */
    const data = await response.json();
    
    /* These properties come from the WeatherAPI response */
    const cityName = data.location.name;
    const country = data.location.country;
    const temperature = data.current.temp_c; /* Temperature in Celsius */
    const condition = data.current.condition.text; /* Weather description */
    const icon = data.current.condition.icon; /* Weather icon URL */
    
    /* ========== Step 9: Display the weather information ========== */
    /* Build HTML to show all the weather data */
    weatherSection.innerHTML = `
      <img src="${icon}" alt="${condition}" style="width: 60px; height: 60px;">
      <p class="location">${cityName}, ${country}</p>
      <p class="temp">${temperature}°C</p>
      <p class="desc">${condition}</p>
    `;
    
    
    console.log('Weather data fetched:', data);
    
  } catch (error) {
   
    console.error('Error fetching weather:', error.message);
    weatherSection.innerHTML = `<p class="note">⚠️ ${error.message}</p>`;
  }
}



/* When user clicks the button, run this function */
getWeatherButton.addEventListener('click', function() {
  
 
  /* Read what the user typed */
  const cityName = cityInput.value;
  
  /* Check if the input is empty or only spaces */
  if (cityName.trim() === '') {
    /* If empty, show an error message */
    weatherSection.innerHTML = '<p class="note">Please enter a city name.</p>';
    return; /* Stop the function here */
  }
  
 
  /* Give feedback to user while fetching */
  weatherSection.innerHTML = '<p class="desc">Loading weather data...</p>';
  
  
  /* Pass the city name to the async function */
  fetchWeather(cityName);
  
});

/* End of script */
