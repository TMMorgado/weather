

const weatherForm = document.querySelector(".weatherForm");
const cityInput = document.querySelector(".cityInput");
const container = document.querySelector(".container");
const apikey = "327781888f964d86b082f93ba584276b";


//button to submit a city
document.addEventListener("submit",async event =>{

    event.preventDefault();
    const city= cityInput.value;
    if (city){
        try{
            const weatherData = await getWeatherData(city)
            displayWeatherInfo(weatherData);
            const img = await getImage(city);
            displayCityImage(img)
        }
        catch(error){
            console.error(error);
            displayError(error)
        }
    }
   
    else{displayError("please enter a city")}
});


async function getWeatherData(city) {
    
    const apiUrl= `https://api.weatherbit.io/v2.0/forecast/daily?city=${city}&days=7&key=${apikey}`;
    
    const response = await fetch (apiUrl);
    

    if (!response.ok){
        throw new Error("Could not fetch weather data") 
    }

    return await response.json()
}

//function to display city image on card
async function getImage(city){
      const apiImagUrl = `https://api.unsplash.com/search/photos/?client_id=qaQ0lEFZbfTnU5Gsetv-EYFkYG6tX8voPM4Tt6ukMRc&query=${city} `;
    const response = await fetch (apiImagUrl);
   

    return await response.json()
   
  
}

//display city image

function displayCityImage(infoImg){


const {results:[d0]}= infoImg;
const { urls:{small}} =d0

const backgroundImg = document.querySelector(".weather-side")
backgroundImg.style.backgroundImage = `url("${small}")`
}


//info city weather
function displayWeatherInfo(data){
  const { city_name, data: [d0] } = data;
    
  const {
    temp,
    rh,           
    slp,         
    weather: { description, icon, code },
    wind_spd      
  } = d0;



    const iconUrl = `/assets/icons/${icon}.png`; 
    document.querySelector("#weather-icon").src = iconUrl;
    
            

   const location = document.querySelector(".location")
   location.textContent = city_name

   const humidit = document.querySelector(".humidity .value")
   humidit.textContent = `${rh} %`

   const descript= document.querySelector(".weather-container .weather-desc")
   descript.textContent = description

   const temperatura= document.querySelector(".weather-container .weather-temp")
   temperatura.textContent =` ${temp} °C`

   const winds = document.querySelector(".wind .value")
   winds.textContent=`${(wind_spd*3.6).toFixed(2)} km/h` 

   const pressur = document.querySelector(".Pressure .value")
   pressur.textContent= `${slp} QNH`


 const items = document.querySelectorAll(".week-list li");
const days = data.data;
const max = Math.min(items.length, days.length - 1);


for (let i = 1; i <= max; i++) {
  const li = items[i - 1];
  const dayData = days[i];

  li.querySelector(".day-temp").textContent = `${Math.round(dayData.temp)} °C`;

  const iconCode = dayData.weather.icon;
  const iconUrl = `/assets/icons/${iconCode}.png`;
  const iconElement = li.querySelector(".day-icon");

  iconElement.style.backgroundImage = `url("${iconUrl}")`;
  iconElement.style.backgroundSize = "contain";
  iconElement.style.backgroundRepeat = "no-repeat";
  iconElement.style.display = "inline-block";
  iconElement.style.width = "40px";
  iconElement.style.height = "40px";
  iconElement.style.verticalAlign = "middle";
}

}


const DEFAULT_CITY = "Porto"; 

document.addEventListener("DOMContentLoaded", async () => {
  try {
    getData();
    const weatherData = await getWeatherData(DEFAULT_CITY);
    displayWeatherInfo(weatherData);
    const img = await getImage(DEFAULT_CITY);
    displayCityImage(img);
  } catch (error) {
    console.error(error);
    displayError("Não foi possível carregar a cidade por defeito.");
  }
});


function getData(){
     //date
    const now = new Date();
    const date = now.getDay();
    const days = ['sunday','monday','tuesday','wednesday','thursday','friday','saturday','sunday','monday','tuesday','wednesday','thursday','friday','saturday'];
    const day = now.getDate();
    const month = now.getMonth();
    const year = now.getFullYear();
    


    const today = document.querySelector(".date-dayname");
    today.textContent = days[date].toUpperCase();
    const Fulldate = document.querySelector(".date-day")
    Fulldate.textContent = `${day} ${month} ${year}`

    const dayafter1 = document.querySelector(".day-name1")
    dayafter1.textContent=days[date+1].slice(0, 3).toUpperCase();

    const dayafter2 = document.querySelector(".day-name2")
    dayafter2.textContent=days[date+2].slice(0, 3).toUpperCase();

      const dayafter3 = document.querySelector(".day-name3")
    dayafter3.textContent=days[date+3].slice(0, 3).toUpperCase();

      const dayafter4 = document.querySelector(".day-name4")
    dayafter4.textContent=days[date+4].slice(0, 3).toUpperCase();

      const dayafter5 = document.querySelector(".day-name5")
    dayafter5.textContent=days[date+5].slice(0, 3).toUpperCase();

      const dayafter6 = document.querySelector(".day-name6")
    dayafter6.textContent=days[date+6].slice(0, 3).toUpperCase();

    
    
  
}

function displayError(message){

    const errorDisplay= document.createElement("p")
    errorDisplay.textContent=message
    errorDisplay.classList.add("errorDisplay")

    container.textContent ="erro"
}

