import React, { useEffect, useState } from "react";
import search_icon from "./assets/photos/search-icon.png";
import sun_img from "./assets/photos/sun.png";

const App = () => {
  const [temp, setTemp] = useState("");
  const [cityName, setCityName] = useState("Bhopal");
  const [humidity, setHumidity] = useState("");
  const [windSpeed, setWindSpeed] = useState('');
  const [name, setName] = useState('');
  
  

  useEffect(() => {
    const weather_api = async (city, apiKey) => {
      const api = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}`
      );
      const data = await api.json();
      let tempreture = Math.trunc(data.main.temp - 273.15);
      setTemp(tempreture);
      setHumidity(data.main.humidity);
      setWindSpeed(data.wind.speed)
      setName(data.name)

      console.log(data);
    };
    weather_api(cityName, "369f3961a10a3b9c77ce1e1956a470da");
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    
    const weather_api = async (city, apiKey) => {
      const api = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}`
      );
      const data = await api.json();
      let tempreture = Math.trunc(data.main.temp - 273.15);
      setTemp(tempreture);
      setHumidity(data.main.humidity);
      setName(data.name)
      
    };
    weather_api(cityName, "369f3961a10a3b9c77ce1e1956a470da");
  };

  return (
    <div className="main">
      <div className="container">
        <form onSubmit={handleSubmit}>
          <input
            onChange={(e) => setCityName(e.target.value)}
            type="text"
            placeholder="Search"
          />
          <img src={search_icon} alt="" onClick={handleSubmit} />
        </form>
        <div className="sun-img">
          <img src={sun_img} alt="" />
          <h1>{temp} °C</h1>
          <h1>{name}</h1>
        </div>
        <div className="footer">
          <div className="humidity">
            <h2>{humidity}</h2>
            <h2>Humidity</h2>
          </div>
          <div className="wind-speed">
            <h2>{windSpeed}</h2>
            <h2>Wind Speed</h2>
          </div>
        </div>
      </div>
    </div>
  );
};

export default App;
// 369f3961a10a3b9c77ce1e1956a470da
