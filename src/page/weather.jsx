import React, { useState } from 'react';
import "./weather"

const API_KEY = "199634cfa3fc922f410017d212386cbc"

function Weather() {
    const [city, setCity] = useState("");
    const [weather, setWeather] = useState(null);
    const [error, setError] = useState(null);

    const fetchweather = async (e) => {
        e.preventDefault();
        if(!city) return;
        const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${API_KEY}`;

        try {
            const respon = await fetch(url);
            const data = await respon.json();

            if(respon.ok){
                setWeather({
                    city: data.name,
                    temperature: data.main.temp,
                    description: data.weather[0].description,
                    icon: data.weather[0].icon,
                    feelsLike: data.main.feels_like,
                    humidity: data.main.humidity,
                    windsSpeed: data.wind.speed,
                    cloudiness: data.clouds.all,
                });
                setError(null);
            }else{
                setWeather(null);
                setError(data.massage || "city not found");
            }
        }catch {
            setWeather(null);
            setError('Error connecting to weather service.')

        }
    };
    return(
        <div className="weather-container">
            <div className="weather-card">
               <div className="weather-card-header">
                <h1>weather Forcast</h1>

                <form onSubmit={fetchweather} className="weather-form">
                    <input
                    type="text"
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    placeholder="Enter city name"
                    required
                    className="weather-input"
                    />
                    <button type="submit" className="weather-button">
                        🔍 search
                    </button>
                </form>
              </div> 

              <div className="weather-card-body">
                 {error && <div className="weather-error">{error}</div>}

                  {weather ? (
                    <div className= "weather-info">
                       <h2>{weather.city}</h2> 

                       <diV className= "weather-icon-wrapper">
                         <img 
                            src={`https://openweathermap.org/img/wn/${weather.icon}@2x.png`}
                            alt="weather icon"
                            className="weather-icon"
                          />
                        </diV>
                        
                            <div className="weather-temperature"> 
                                {Math.round(weather.temperature)}℃
                                
                            </div> 
                            <div className="weather-description">{weather.description}</div> 

                            <div className="weather-details-grid">
                               <div className='weather-detail-box'>
                                <div className="wather-lable">feels like</div>
                                <div className="weather-value">{Math.round(weather.feelsLike)}℃</div>  
                            </div> 
                            <div  className="weather-detail-box">
                            <div className="weather-lable"> wind speed</div>
                            <div className="weather-value">{weather.windsSpeed} m/s</div>
                            </div>
                            <div className="weather-detail-box">
                                <div className="weather-lable">condition</div>
                                <div className="weather-value">{weather.description}</div>
                            </div>
                       </div>
                     </div>
                   ) : (
                    <div className= "weather-placeholder">
                        ☁
                        <p>Enter a city name to get the weather Forcast</p>
                     </div>

                ) }
              </div>
            </div>
            <footer className="weather-footer">
                Powered by Drain hubTech

            </footer>
        </div>
        
    )
}  
export default Weather;
