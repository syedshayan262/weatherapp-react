Simple Weather App (React + TypeScript + Axios)
This is a beginner‑friendly weather application built using React, TypeScript, and Axios.
The user can enter a city name and fetch real‑time weather information from the OpenWeather API.

Features
Search weather by city name

Shows:

Temperature (°C)

Weather condition (Clear, Clouds, Rain, etc.)

Humidity

Wind speed

Handles errors such as:

Invalid city

Empty input

Invalid API key

Simple and clean user interface

Technologies Used
React

TypeScript

Axios

OpenWeather API

How It Works

User enters a city name

The app sends a GET request using Axios

If the city exists, weather data is displayed

If the city is invalid or the API key is wrong, an error message appears

All errors are handled using try/catch

Common Issues
City not found
Incorrect spelling

City not available in OpenWeather database

Invalid API key
Key not activated yet

Wrong key

Extra spaces

Using a Visual Crossing key by mistake

License
This project is free to use for learning and personal development.
