import { useState } from "react";
import axios from "axios";

export default function App() {
  const [city, setCity] = useState("");
  const [data, setData] = useState(null);
  const [msg, setMsg] = useState("");

  const API_KEY = "a83ce7a06d39eb00bbaafb9426cb3c7e";

  const handleSearch = async () => {
    if (city.trim() === "") {
      setMsg("Please enter a city name");
      return;
    }

    try {
      const res = await axios.get(
        `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric?
        unitGroup=us
        &key=YYE6VM5ZHGLL6EHVMJWAQPDW4
        &contentType=json`
      );
      setData(res.data);
      setMsg("");
    } catch (error) {
      setMsg("City not found");
      setData(null);
    }
  };

  return (
    <div style={{ textAlign: "center", padding: "20px", fontFamily: "Arial" }}>
      <h2>Simple Weather App</h2>

      <input
        type="text"
        placeholder="Enter city..."
        value={city}
        onChange={(e) => setCity(e.target.value)}
        style={{ padding: "8px", width: "200px" }}
      />

      <button
        onClick={handleSearch}
        style={{ padding: "8px 12px", marginLeft: "10px" }}
      >
        Search
      </button>

      {msg && <p style={{ color: "red" }}>{msg}</p>}

      {data && (
        <div
          style={{
            marginTop: "20px",
            background: "#f2f2f2",
            padding: "15px",
            borderRadius: "8px",
            display: "inline-block",
          }}
        >
          <h3>{data.name}</h3>
          <p>{data.weather[0].main}</p>
          <h1>{data.main.temp}°C</h1>

          <p>Humidity: {data.main.humidity}%</p>
          <p>Wind: {data.wind.speed} m/s</p>
        </div>
      )}
    </div>
  );
}
