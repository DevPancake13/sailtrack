const longestSessionQuickStat = document.getElementById('longest-session-quick-stat');

const longestSession = Number(localStorage.getItem('longestSession')) || 0;

longestSessionQuickStat.textContent = formatTime(longestSession);