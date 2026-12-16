// TODO: Let sailors choose their location in the app.
let sailingLocation = {
    name: "Riverside Yacht Club",
    latitude: 41.0236,
    longitude: -73.5917
};
let foundHighTide = false;
let foundLowTide = false;
 


// Conditions page displays
const windSpeed = document.getElementById('wind-speed')
const displayLocation = document.getElementById('sail-location')
const windGusts = document.getElementById('wind-gusts')
const highTideDisplay = document.getElementById('future-high-tides')
const lowTideDisplay = document.getElementById('future-low-tides')

function locSuccess(position) {
    const userLat = position.coords.latitude
    const userLong = position.coords.longitude
    console.log('User is sailing at: ' + userLat, userLong)
    sailingLocation.latitude = userLat
    sailingLocation.longitude = userLong
    getLocName()
    showWindReadings();
    getTides();
};

function locError(error) {
    displayLocation.textContent = 'SailTrack encountered an error fetching your location. Maybe try allowing location access?'
    console.log(error.message)
};

async function getLocName() {
    const locationUrl = 'https://api.bigdatacloud.net/data/reverse-geocode-client?latitude=' + sailingLocation.latitude + '&longitude=' + sailingLocation.longitude + '&localityLanguage=en';
    const response = await fetch(locationUrl)
    const data = await response.json()
    displayLocation.textContent = 'You are sailing at: ' + data.locality + ', ' + data.principalSubdivision
}

async function getTides() {
    const tideUrl = 'https://marine-api.open-meteo.com/v1/marine?latitude=' + sailingLocation.latitude + '&longitude=' + sailingLocation.longitude + '&hourly=sea_level_height_msl&timezone=auto'
    const response = await fetch(tideUrl)
    const data = await response.json()
    console.log(data)
    const tideTimes = data.hourly.time
    const tideHeights =  data.hourly.sea_level_height_msl
    console.log(tideHeights[0])
    console.log(tideTimes[0])

    // Compare each hourly height with both neighbors to estimate peaks and troughs.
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
            foundLowTide === false &&
            tideHeights[i] < tideHeights[i - 1] &&
            tideHeights[i] < tideHeights[i + 1] &&
            tideDate > now
        ) {
            foundLowTide = true
            console.log('Low Tide: ' + tideHeights[i] + ' | ' + tideTimes[i] + 'm')
            lowTideDisplay.textContent = tideHeights[i] + 'm' + ' on ' + formattedTime
        }
    }
}

// The Conditions page shows gusts alongside the dashboard's wind reading.
async function showWindReadings() {
    try {
        const weather = await getWeather(sailingLocation.latitude, sailingLocation.longitude);
        windSpeed.textContent = formatWind(weather.wind_speed_10m);
        windGusts.textContent = formatWind(weather.wind_gusts_10m);
    } catch (error) {
        windSpeed.textContent = 'Unavailable';
        windGusts.textContent = 'Unavailable';
        console.warn(error.message);
    }
}

// Start the three requests once the browser supplies coordinates.
getLocation(locSuccess, locError);
console.log('conditions.js loaded successfully');
