// Track elapsed seconds and keep the interval ID so Stop can cancel it.
let seconds = 0;
let isRunning = false;
let timerInterval;

// The record is stored in seconds, while history entries contain formatted times.
let longestSession = Number(localStorage.getItem('longestSession')) || 0;
let savedSessions = JSON.parse(localStorage.getItem('previousSessions')) || []

// Timer controls and displays
const startButton = document.getElementById('start-button');
const stopButton = document.getElementById('stop-button');
const timer = document.getElementById('timer');
const longestSessionLabel = document.getElementById('longest-session')
const sessionHistory = document.getElementById('session-history')

function updateLongestSession() {
    longestSessionLabel.textContent = formatTime(longestSession);
}

function updateTimer(){
    timer.textContent = formatTime(seconds)
};

// Check for a new record before resetting the elapsed time.
function clearTimer(){
    if (seconds > longestSession) {
        longestSession = seconds;
        localStorage.setItem('longestSession', longestSession)
        console.log(localStorage.getItem('longestSession'))
        updateLongestSession()
    }
    seconds = 0
    timer.textContent = '00:00:00'
};

// Save sessions in chronological order and display the newest one first.
function updateSessionHistory(){
    sessionHistory.innerHTML = ''
    localStorage.setItem('previousSessions', JSON.stringify(savedSessions))
    console.log(savedSessions)
    savedSessions.forEach(session => {
        const oldSessionDisplay = document.createElement('li')
        oldSessionDisplay.textContent = 'Session Length : ' + session.length + ' on ' +  new Date(session.date).toLocaleString ('en-US', {
            month: 'long',
            day: 'numeric',
            hour: 'numeric',
            minute: '2-digit'
        })
        sessionHistory.prepend(oldSessionDisplay)
    });
}

// Ignore repeated Start clicks so only one interval runs at a time.
startButton.addEventListener('click', function() {
    if (isRunning === false) {
        isRunning = true;
        timerInterval = setInterval(function() {
            seconds++;
            updateTimer()
        }, 1000);
        console.log('Timer started');
    }
});

// Capture the session length and end time before clearing the timer.
stopButton.addEventListener('click', function() {
    if (isRunning === true) {
        isRunning = false;
        savedSessions.push({length: formatTime(seconds), date: Date.now()})
        clearInterval(timerInterval);
        console.log('Timer stopped');
        updateSessionHistory()
    }
    clearTimer();
});

// Show the saved record and history when the page loads.
updateLongestSession();
updateSessionHistory();
console.log('sailtimer.js loaded successfully')