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
                
                const currentDay = response.days[0]
            })
    }
});