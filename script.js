document.addEventListener("DOMContentLoaded",()=>{

    const cityinput=document.getElementById("city-input")
    const getweatherbtn=document.getElementById("get-weather-btn")
    const weatherinfo=document.getElementById("weather-info")
    const citynamedisplay=document.getElementById("city-name")
    const tempereaturedisplay=document.getElementById("temperature")
    const descriptiondisplay=document.getElementById("description")
    const errormessage=document.getElementById("error-message")

    const API_key="713777be255567979e33e0ece039fbb6"
 
    getweatherbtn.addEventListener('click',async()=>{
        const city= cityinput.value.trim();
        if(!city) return;
        
        try {
           const weatherdata=await fetchweatherdata(city)
           dispalyweatherdata(weatherdata)
        } catch (error) {
            showerror();
                }

    });

    async function fetchweatherdata(city){
        const url=`https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${API_key}`;

        const response=await fetch(url);
        console.log(response)

        if(!response.ok){
            throw new Error("city not found")

        }
        const data=await response.json();
        return data;

    }

    function dispalyweatherdata(data){
        
        const {name,main,weather}=data
        citynamedisplay.textContent=name
        tempereaturedisplay.textContent=`temperature: ${main.temp}`
        descriptiondisplay.textContent=`weather: ${weather[0].description}`
        weatherinfo.classList.remove('hidden');
        errormessage.classList.add('hidden');
        
    }

    function showerror(){
        weatherinfo.classList.add('hidden')
        errormessage.classList.remove('hidden')
    }
})