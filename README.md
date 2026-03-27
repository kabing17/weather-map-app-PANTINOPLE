# Weather & Map App

## Description
A web application that allows users to search for real-time weather information of any city and view its location on an interactive Google Map. Built using HTML, CSS, and vanilla JavaScript with API integration.

## Features
- Search weather by city name
- Displays city name, country, temperature, weather description, humidity, and wind speed
- Shows weather icon from OpenWeather
- Interactive Google Map with a marker on the searched city
- Enter key support for quick search
- Error handling for invalid cities, network failures, and incomplete data
- Map hidden until a valid search is made

## Setup
1. Clone the repo
2. Create a `config.js` file in the root folder (this file is gitignored):
```js
const CONFIG = {
    OPENWEATHER_API_KEY: "your_openweather_key",
    GOOGLE_MAPS_API_KEY: "your_google_maps_key"
};
```
3. Open `index.html` in a browser

> API keys are stored in `config.js` which is excluded from the repository via `.gitignore`.

## Screenshot of Output
> Add your screenshot here (save as `screenshot.png` in the project folder)

![Weather Result](screenshot.png)

## APIs Used
- [OpenWeatherMap API](https://openweathermap.org/api) — for real-time weather data
- [Google Maps JavaScript API](https://developers.google.com/maps/documentation/javascript) — for map display and city marker

## Your Name
Pantinople
