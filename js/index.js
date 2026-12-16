// Show the timer's saved record, defaulting to zero for a first visit.
const longestSessionQuickStat = document.getElementById('longest-session-quick-stat');

const longestSession = Number(localStorage.getItem('longestSession')) || 0;

longestSessionQuickStat.textContent = formatTime(longestSession);

// Wait for the browser's coordinates before requesting local wind speed.
const windQuickStat = document.getElementById('cur-wind-speed');

async function showWindSpeed(position) {
    try {
        const weather = await getWeather(position.coords.latitude, position.coords.longitude);
        windQuickStat.textContent = formatWind(weather.wind_speed_10m);
    } catch (error) {
        windQuickStat.textContent = 'Unavailable';
        console.warn(error.message);
    }
}

function showLocationError(error) {
    windQuickStat.textContent = error.code === 1 ? 'Location access denied' : 'Location unavailable';
}

windQuickStat.textContent = 'Loading…';
getLocation(showWindSpeed, showLocationError);
console.log('index.js loaded successfully');
