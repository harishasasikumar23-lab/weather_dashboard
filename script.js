const apiKey = "ebe8894ef719cc21c05e54da7a16252f";

async function getWeather(){

    const city = document.getElementById("city").value.trim();
    const result = document.getElementById("result");

    if(city===""){
        result.innerHTML="<p style='color:red;'>Please enter a city name.</p>";
        return;
    }

    try{

        const response = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`
        );

        if(!response.ok){
            throw new Error("City not found.");
        }

        const data = await response.json();

        result.innerHTML = `
            <h2>${data.name}, ${data.sys.country}</h2>
            <p>🌡 Temperature : ${data.main.temp} °C</p>
            <p>💧 Humidity : ${data.main.humidity}%</p>
            <p>🌬 Wind Speed : ${data.wind.speed} m/s</p>
            <p>☁ Weather : ${data.weather[0].description}</p>
        `;

    }catch(error){

        result.innerHTML=`<p style="color:red;">${error.message}</p>`;

    }

}