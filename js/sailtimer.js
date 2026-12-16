let seconds = 0;
let isRunning = false;
let timerInterval;
let hours = Math.floor(seconds / 3600);
let minutes = Math.floor((seconds % 3600) / 60);
let remainingSeconds = 	seconds % 60
let longestSession = Number(localStorage.getItem('longestSession')) || 0;
let savedSessions = JSON.parse(localStorage.getItem('previousSessions')) || []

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

function clearTimer(){
    if (seconds > longestSession) {
        longestSession = seconds;
        localStorage.setItem('longestSession', longestSession)
        const sessionRecord = localStorage.getItem('longestSession')
        console.log(sessionRecord)
        updateLongestSession()
    }
    seconds = 0
    timer.textContent = '00:00:00'
};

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

updateLongestSession();
updateSessionHistory();