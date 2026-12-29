import "./styles.css";
import "./reset.css";

const locationInput = document.querySelector("#locationInput")
let foundLocation = undefined

locationInput.addEventListener("keydown", (event) => {
    if (event.key === "Enter") {
        const location = locationInput.value;
        loadDivs("F", location, "us")
    }
});

function newColumn(text) {
    const column = document.createElement('td')
    column.textContent = text
    return column
}

function loadDivs(unit, location, unitGroup) {
    resetDivs()

    const loading = document.querySelector("#loading")
    loading.textContent = "Loading..."
    loading.style.display = "block";

    let responseSuccess = true

    fetch(`https://weather.visualcrossing.com/VisualCrossingWebServices/rest/services/timeline/${location}?unitGroup=${unitGroup}&key=NAKJR3TQCKZYAWYUKPEDQJV73&contentType=json`)
        .then(response => {
            console.log(response.status)
            if (response.status !== 200) {
                loading.textContent = "Error! Could not fetch data :("
                responseSuccess = false
                return
            } else {
                return response.json()
            }
        })
        .then(response => {
            if(!responseSuccess){
                return
            }

            loading.style.display = "none";

            const weatherContainer = document.querySelector('#weather-container')
            weatherContainer.style.display = "block";

            const dailyWeather = document.querySelector('#daily-weather')
            dailyWeather.style.display = "block";

            const locationHeading = document.querySelector("#location-text")
            foundLocation =  String(response.resolvedAddress).charAt(0).toUpperCase() + String(response.resolvedAddress).slice(1).toLowerCase();
            locationHeading.textContent = `Location: ${foundLocation}`

            const currentDay = response.days[0]
            const mainTemp = document.querySelector("#main-temp")
            mainTemp.textContent = `${currentDay.temp}${unit}`

            const subtext = document.querySelector("#weather-subtext")
            subtext.textContent = response.description

            const extraTemp = document.querySelector("#extra-info")
            const minTemp = document.createElement('p')
            minTemp.textContent = `Min - ${currentDay.tempmin}${unit}`
            extraTemp.appendChild(minTemp)

            const maxTemp = document.createElement('p')
            maxTemp.textContent = `Max - ${currentDay.tempmax}${unit}`
            extraTemp.appendChild(maxTemp)

            const feelslike = document.createElement('p')
            feelslike.textContent = `Feelslike Temperature - ${currentDay.feelslike}${unit}`
            extraTemp.appendChild(feelslike)

            const tempTableRow = document.querySelectorAll('#tempTable-row > td')
            tempTableRow[0].textContent = currentDay.humidity
            tempTableRow[1].textContent = currentDay.windspeed
            tempTableRow[2].textContent = currentDay.pressure
            tempTableRow[3].textContent = currentDay.precip
            tempTableRow[4].textContent = currentDay.cloudcover

            const dailyWeatherTable = dailyWeather.querySelector("table > tbody")
            const tempCol = dailyWeatherTable.querySelector("#temperature-col")
            tempCol.textContent = `Temperature (${unit})`

            for (let i = 0; i < response.days.length; i++) {
                const row = document.createElement('tr')
                dailyWeatherTable.appendChild(row)


                const day = response.days[i]
                row.appendChild(newColumn(day.datetime))
                row.appendChild(newColumn(day.temp))
                row.appendChild(newColumn(day.humidity))
                row.appendChild(newColumn(day.windspeed))
                row.appendChild(newColumn(day.conditions))
            }
        })
}

function resetDivs() {
    const dailyWeather = document.querySelector('#daily-weather')
    const dailyWeatherTable = dailyWeather.querySelector("table > tbody")
    const extraTemp = document.querySelector("#extra-info")

    while (dailyWeatherTable.firstChild && dailyWeatherTable.lastChild.id !== "daily-weather-title") {
        dailyWeatherTable.removeChild(dailyWeatherTable.lastChild);
    }

    while (extraTemp.firstChild) {
        extraTemp.removeChild(extraTemp.lastChild);
    }

    const weatherContainer = document.querySelector('#weather-container')
    weatherContainer.style.display = "none";
    
    dailyWeather.style.display = "none";
}

const celsiusButton = document.querySelector("#celsius")
const fahrenheitButton = document.querySelector("#fahrenheit")

celsiusButton.addEventListener('click', event => {
    if (foundLocation !== undefined) {
        loadDivs("°C", foundLocation, "uk")
    }
})

fahrenheitButton.addEventListener('click', event => {
    if (foundLocation !== undefined) {
        loadDivs("F", foundLocation, "us")
    }
})