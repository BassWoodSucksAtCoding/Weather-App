import "./styles.css";
import "./reset.css";

const locationInput = document.querySelector("#locationInput")
locationInput.addEventListener("keydown", (event) => {
    if (event.key === "Enter") {
        const location = locationInput.value;
        const loading = document.querySelector("#loading")
        loading.style.display = "block";
        fetch(`https://weather.visualcrossing.com/VisualCrossingWebServices/rest/services/timeline/${location}?unitGroup=us&key=NAKJR3TQCKZYAWYUKPEDQJV73&contentType=json`)
            .then(response => {
                return response.json()
            })
            .then(response => {
                loading.style.display = "none";

                const weatherContainer = document.querySelector('#weather-container')
                weatherContainer.style.display = "block";

                const dailyWeather = document.querySelector('#daily-weather')
                dailyWeather.style.display = "block";

                const locationHeading = document.querySelector("#location-text")
                locationHeading.textContent = `Location: ${response.resolvedAddress}`

                const currentDay = response.days[0]
                const mainTemp = document.querySelector("#main-temp")
                mainTemp.textContent = `${currentDay.temp}°C`

                const subtext = document.querySelector("#weather-subtext")
                subtext.textContent = response.description

                const extraTemp = document.querySelector("#weather-header > div")
                const minTemp = document.createElement('p')
                minTemp.textContent = `Min - ${currentDay.tempmin}°C`
                extraTemp.appendChild(minTemp)

                const maxTemp = document.createElement('p')
                maxTemp.textContent = `Max - ${currentDay.tempmax}°C`
                extraTemp.appendChild(maxTemp)

                const feelslike = document.createElement('p')
                feelslike.textContent = `Feelslike Temperature - ${currentDay.feelslike}°C`
                extraTemp.appendChild(feelslike)

                const tempTableRow = document.querySelectorAll('#tempTable-row > td')
                tempTableRow[0].textContent = currentDay.humidity
                tempTableRow[1].textContent = currentDay.windspeed
                tempTableRow[2].textContent = currentDay.pressure
                tempTableRow[3].textContent = currentDay.dew
                tempTableRow[4].textContent = currentDay.cloudcover

                const dailyWeatherTable = dailyWeather.querySelector("table > tbody")

                for (let i = 0; i < response.days.length; i++) {
                    console.log("h")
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
});

function newColumn(text) {
    const column = document.createElement('td')
    column.textContent = text
    return column
}