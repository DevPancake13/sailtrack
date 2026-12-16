// The timer and dashboard share this HH:MM:SS display format.
function formatTime(totalSeconds) {
    let hours = Math.floor(totalSeconds / 3600);
    let minutes = Math.floor((totalSeconds % 3600) / 60);
    let remainingSeconds = totalSeconds % 60;

    let formattedHours = hours.toString().padStart(2, '0');
    let formattedMinutes = minutes.toString().padStart(2, '0');
    let formattedSeconds = remainingSeconds.toString().padStart(2, '0');

    return formattedHours + ':' + formattedMinutes + ':' + formattedSeconds
};

// Each page supplies its own callbacks for location success and failure.
function getLocation(onSuccess, onError) {
    if (!navigator.geolocation) {
        onError(new Error('Location is unavailable in this browser.'));
        return;
    }
    navigator.geolocation.getCurrentPosition(onSuccess, onError, { timeout: 10000 });
}

// Return the readings so each page can choose which ones to display.
async function getWeather(latitude, longitude) {
    const weatherUrl = `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current=wind_speed_10m,wind_gusts_10m&wind_speed_unit=kn`;
    const response = await fetch(weatherUrl);
    if (!response.ok) {
        throw new Error('Weather request failed with status ' + response.status);
    }

    const data = await response.json();
    return data.current;
}

// Zero knots is a valid reading even when other measurements are missing.
function formatWind(speed) {
    return Number.isFinite(speed) ? speed + ' knots' : 'Unavailable';
}
