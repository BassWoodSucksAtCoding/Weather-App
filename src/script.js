import "./styles.css";
import "./reset.css";

const locationInput = document.querySelector("#locationInput")
locationInput.addEventListener("keydown", (event) => {
    if (event.key === "Enter") {
        const location = locationInput.value;
        fetch(`https://weather.visualcrossing.com/VisualCrossingWebServices/rest/services/timeline/${location}?unitGroup=us&key=NAKJR3TQCKZYAWYUKPEDQJV73&contentType=json`)
            .then(response => {
                return response.json()
            })
            .then(response => {
                console.log(response)
                const locationHeading = document.querySelector("#location-text")
                locationHeading.textContent = `Location: ${response.resolvedAddress}`

                const currentDay = response.days[0]
                const mainTemp = document.querySelector("#main-temp")
                mainTemp.textContent = `${currentDay.temp}℃`

                const subtext = document.querySelector("#weather-subtext")
                subtext.textContent = response.description

                const extraTemp = document.querySelector("#weather-header > div")
                const minTemp = document.createElement('p')
                minTemp.textContent = `Min - ${currentDay.tempmin}℃`
                extraTemp.appendChild(minTemp)

                const maxTemp = document.createElement('p')
                maxTemp.textContent = `Max - ${currentDay.tempmax}℃`
                extraTemp.appendChild(maxTemp)

                const feelslike = document.createElement('p')
                feelslike.textContent = `Feelslike Temperature - ${currentDay.feelslike}℃`
                extraTemp.appendChild(feelslike)
            })
    }
});