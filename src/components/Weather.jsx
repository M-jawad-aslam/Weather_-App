import React, { useEffect, useRef, useState } from "react";
import "./Weather.css";

const Weather = () => {
  const [weatherData, setWeatherData] = useState(null);
  const inputRef = useRef(null);

  // 🎯 Detect weather type
  const getWeatherClass = (icon) => {
    if (!icon) return "";

    if (icon.includes("11")) return "storm"; // ⚡
    if (icon.includes("09") || icon.includes("10")) return "rain"; // 🌧️
    if (icon.includes("n")) return "night"; // 🌙
    return "day"; // 🌞
  };

  const search = async (city) => {
    if (city === "") {
      alert("Enter city name");
      return;
    }

    try {
      const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${import.meta.env.VITE_APP_ID}`;
      const res = await fetch(url);
      const data = await res.json();

      if (!res.ok) {
        alert(data.message);
        return;
      }

      setWeatherData({
        humidity: data.main.humidity,
        windSpeed: data.wind.speed,
        temperature: Math.floor(data.main.temp),
        location: data.name,
        icon: data.weather[0].icon,
      });
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    search("London");
  }, []);

  return (
    <div className={`weather ${getWeatherClass(weatherData?.icon)}`}>
      <div className="search-bar">
        <input ref={inputRef} type="text" placeholder="Enter city..." />
        <img
          src="https://cdn-icons-png.flaticon.com/512/622/622669.png"
          onClick={() => search(inputRef.current.value)}
        />
      </div>

      {weatherData && (
        <>
          <img
            className="weather-icon"
            src={`https://openweathermap.org/img/wn/${weatherData.icon}@2x.png`}
          />

          <p className="temperature">{weatherData.temperature}°C</p>
          <p className="location">{weatherData.location}</p>

          <div className="weather-data">
            <div className="col">
              <img src="https://cdn-icons-png.flaticon.com/512/4148/4148460.png" />
              <div>
                <p>{weatherData.humidity}%</p>
                <span>Humidity</span>
              </div>
            </div>

            <div className="col">
              <img src="https://cdn-icons-png.flaticon.com/512/1116/1116453.png" />
              <div>
                <p>{weatherData.windSpeed} km/h</p>
                <span>Wind</span>
              </div>
            </div>
          </div>
        </>
      )}
    </div>
  );
};

export default Weather;
