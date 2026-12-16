let sailingLocation = {
    //CHANGE TO BE EDITABLE IN APP LATER
    name: "Riverside Yacht Club",
    latitude: 41.0236,
    longitude: -73.5917
};
let foundHighTide = false;


const tideUrl = 'https://marine-api.open-meteo.com/v1/marine?latitude=' + sailingLocation.latitude + '&longitude=' + sailingLocation.longitude + '&hourly=sea_level_height_msl&timezone=auto'
const weatherUrl = 'https://api.open-meteo.com/v1/forecast?latitude=' + sailingLocation.latitude + '&longitude=' + sailingLocation.longitude + '&current=wind_speed_10m,wind_direction_10m,wind_gusts_10m&wind_speed_unit=kn';
const windSpeed = document.getElementById('wind-speed')
const displayLocation = document.getElementById('sail-location')
const windGusts = document.getElementById('wind-gusts')
const highTideDisplay = document.getElementById('future-high-tides')
const lowTideDisplay = document.getElementById('future-low-tides')


async function getTides() {
    const response = await fetch(tideUrl)
    const data = await response.json()
    console.log(data)
    const tideTimes = data.hourly.time
    const tideHeights =  data.hourly.sea_level_height_msl
    console.log(tideHeights[0])
    console.log(tideTimes[0])

    for (let i = 1; i < tideHeights.length - 1; i++) {
        const now = new Date();
        const tideDate = new Date(tideTimes[i])
        let formattedTime = tideDate.toLocaleString('en-US', {
            month: 'long',
            day: 'numeric',
            hour: 'numeric',
            minute: '2-digit'
        });
        if (
            foundHighTide === false &&
            tideHeights[i] > tideHeights[i - 1] &&
            tideHeights[i] > tideHeights[i + 1] &&
            tideDate > now
        ) {
            foundHighTide = true;
            console.log('High Tide: ' + tideTimes[i] + ' | ' + tideHeights[i] + 'm');
            highTideDisplay.textContent = tideHeights[i] + 'm' + ' on ' + formattedTime
        }

        else if (
            foundHighTide === false &&
            tideHeights[i] < tideHeights[i - 1] &&
            tideHeights[i] < tideHeights[i + 1] &&
            tideDate > now
        ) {
            console.log('Low Tide: ' + tideHeights[i] + ' | ' + tideTimes[i] + 'm')
            lowTideDisplay.textContent = tideHeights[i] + 'm' + ' on ' + formattedTime

    }
}};

async function getWeather() {
    const response = await fetch(weatherUrl)
    const data = await response.json()
    console.log(data)
    windSpeed.textContent = data.current.wind_speed_10m + ' knots'
    displayLocation.textContent = 'You are sailing at: ' + sailingLocation.name
    windGusts.textContent = data.current.wind_gusts_10m + ' knots'
};

getWeather();
getTides();