// Function to switch tabs
function openTab(tabName) {
    const tabs = document.getElementsByClassName("tabcontent");
    for (let tab of tabs) tab.style.display = "none";
  
    document.getElementById(tabName).style.display = "block";
  }
  
  // Default open tab
  document.addEventListener("DOMContentLoaded", () => {
    openTab("songs");
  });
  
  // Meditation Timer
  const startBtn = document.getElementById("startMeditation");
  const timerDisplay = document.getElementById("timerDisplay");
  
  if (startBtn) {
    startBtn.addEventListener("click", () => {
      let time = 60;
      timerDisplay.textContent = "Relax... 60 seconds left 🕊️";
  
      const interval = setInterval(() => {
        time--;
        timerDisplay.textContent = `Relax... ${time} seconds left 🕊️`;
  
        if (time <= 0) {
          clearInterval(interval);
          timerDisplay.textContent = "Well done! You completed your 1-minute meditation 💙";
        }
      }, 1000);
    });
  }
  