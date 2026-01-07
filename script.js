const inputBox = document.querySelector('.input-box');
const searchBtn = document.getElementById('searchBtn');
const weatherImg = document.querySelector('.weather-img');
const temperature = document.querySelector('.temperature');
const description = document.querySelector('.description');
const humidity = document.getElementById('humidity');
const wind_speed = document.getElementById('wind-speed');
const locationNotFound = document.querySelector('.location-not-found');
const weather_body = document.querySelector('.weather-body');
const loadingSpinner = document.querySelector('.loading-spinner');

async function weather(city){
    const api_key = "1e7d77fc95ac0417e290a63860e27e43";
    const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${api_key}&units=metric`;
    try {
    loadingSpinner.style.display = "block";
    weather_body.style.display = "none";
     const response = await fetch(`${url}`);
     if(!response.ok){
        throw new Error("City Not Found");
     }   
     const weather_data = await response.json();

       if(weather_data.cod !== 200){
            throw new Error(weather_data.message);
        }
    temperature.innerHTML = `${Math.round(weather_data.main.temp - 273.15)}°C`;
    description.innerHTML = `${weather_data.weather[0].description}`;
    wind_speed.innerHTML = `${weather_data.wind.speed}Km/h`;
    humidity.innerHTML = `${weather_data.main.humidity}%`;

           switch(weather_data.weather[0].main){
        case "Clouds":
            weatherImg.src = "sun_with_cloud.png";
            break;
        case "Clear":
            weatherImg.src = "cloud.png"
            break;
        case "Rain":
            weatherImg.src = "rain.png"
            break;
        case "Mist":
            weatherImg.src = "mist.png"
            break;
        case "Snow":
            weatherImg.src = "snow.png"
            break;
    }

    } catch (error) {
    weather_body.style.display = "none";
    loadingSpinner.style.display = "none";
    locationNotFound.style.display = "block";   
    }

}

searchBtn.addEventListener('click', ()=>{
    weather(inputBox.value);
    // inputBox.focus();
})

inputBox.addEventListener('keypress', (e)=>{
    if(e.key === 'Enter'){
        weather(inputBox.value); 
    }
})