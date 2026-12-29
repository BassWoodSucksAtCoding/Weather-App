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
                const locationHeading = document.querySelector("#weather-header > h2")
                locationHeading.textContent = `Location: ${response.resolvedAddress}\u00A0\u00A0\u00A0\u00A0\u00A0\u00A0\u00A0Timezone: ${response.timezone}`

                const currentDay = response.days[0]
                const mainTemp = document.querySelector("#main-temp")
                mainTemp.textContent = currentDay.temp
            })
    }
});