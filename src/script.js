const apikey = "b5ea5719795ef84b858752521b8d5cb4";
const apiurl =`https://api.openweathermap.org/data/2.5/weather?units=metric&q=`;
let city = document.querySelector("#cityInput");
let Search = document.querySelector("#Search");



async function getweather(city) {
  try{
    let rawdata = await fetch(apiurl + city + `&appid=${apikey}`);
    let data = await rawdata.json();
 document.querySelector("#temp").innerText=`${data.main.temp}℃`;
 document.querySelector("#name").innerText = `${data.name} , ${data.sys.country}`;
 document.querySelector("#windspeed").innerText=`${data.wind.speed} KM/h`;
 document.querySelector("#humidity").innerText=`${data.main.humidity} %`;
 function getsuntime(ms) {
    const date = new Date(ms);
    let hours = date.getHours();
    const minutes = date.getMinutes().toString().padStart(2, '0');
    
    const ampm = hours >= 12 ? 'PM' : 'AM';

    hours = hours % 12;
    hours = hours ? hours : 12; // the hour '0' should be '12'
    hours = hours.toString().padStart(2, '0');

    return `${hours}:${minutes} ${ampm}`;
}
let sunrisetime = getsuntime(data.sys.sunrise * 1000);
document.querySelector("#sunrisetime").innerText = `${sunrisetime}`;

let sunsettime = getsuntime(data.sys.sunset * 1000);
document.querySelector("#sunsettime").innerText = `${sunsettime}`;
  document.querySelector("#icon").innerHTML = "";
  document.querySelector("#box").classList.remove("bg-[url(cloudy.jpg)]");
     document.querySelector("#box").classList.remove("bg-[url(sunrise.jpg)]");
       document.querySelector("#box").classList.remove("bg-[url(rain.png)]");
            document.querySelector("#box").classList.remove("bg-[url(clear.jpg)]");
              document.querySelector("#box").classList.remove("bg-[url(fog.jpg)]");
               document.querySelector("#box").classList.remove("bg-[url(sunrise.jpg)]");
 if(data.weather[0].main == "Clouds"){
  document.querySelector("#icon").innerHTML = `<i class="ri-cloudy-fill"></i>`;
  document.querySelector("#box").classList.add("bg-[url(cloudy.jpg)]");
      };
      if(data.weather[0].main == "Haze"){
        document.querySelector("#icon").innerHTML = `<i class="ri-haze-fill"></i>`;
        document.querySelector("#box").classList.add("bg-[url(sunrise.jpg)]");
      };
        if(data.weather[0].main == "Rain"){
        document.querySelector("#icon").innerHTML = `<i class="ri-heavy-showers-fill"></i>`;
        document.querySelector("#box").classList.add("bg-[url(rain.png)]");
      };
        if(data.weather[0].main == "Clear"){
        document.querySelector("#icon").innerHTML = `<i class="ri-sun-fill"></i>`;
          document.querySelector("#box").classList.add("bg-[url(clear.jpg)]");
      };
        if(data.weather[0].main == "Fog"){
        document.querySelector("#icon").innerHTML = `<i class="ri-foggy-fill"></i>`;
          document.querySelector("#box").classList.add("bg-[url(fog.jpg)]");
      };
        if(data.weather[0].main == "Mist"){
        document.querySelector("#icon").innerHTML = `<i class="ri-mist-fill"></i>`;
          document.querySelector("#box").classList.add("bg-[url(sunrise.jpg)]");
      };
      document.querySelector("#weather-written").innerText = `${data.weather[0].main}`;
      document.querySelector("#mintemp").innerText = `${data.main.temp_min}℃`;
      document.querySelector("#maxtemp").innerText = `${data.main.temp_max}℃`;
      document.querySelector("#feel-like-temp").innerText = `${data.main.feels_like}℃`;
      document.querySelector("#visibility").innerText = `${data.visibility / 1000} KM`;
      }

catch(error){
 alert("Enterd city has no wheather informations");
}
}
Search.addEventListener("click",()=>{
  getweather(city.value);
});
city.addEventListener("keydown",(e)=>{
  if (e.key === 'Enter') {
      getweather(city.value);
  };
})
