const pomodoroPage = document.querySelector('.pomodoroPage');
const setTimerPage = document.querySelector('.setTimerPage');
const startPausePlayBtn = document.getElementById('startPausePlayBtn');
const resetBtn = document.getElementById('resetBtn');
const setTimerBtn = document.getElementById('setTimerBtn');
const exitBtn = document.getElementById('exitBtn');
let userWorkTime = document.getElementById('workTime');
let userShortBreakTime = document.getElementById('shortBreakTime');
let userLongBreakTime = document.getElementById('longBreakTime');
let breakOverSound = document.getElementById('breakOverSound');
let workOverSound = document.getElementById('workOverSound');
let pomodroTimer = document.getElementById('timer');
let sessionStatus = document.getElementById('sessionStatus');



let workTime, shortBreakTime, longBreakTime;
let duration;
let pomodoroSessionCounter = 0;
let isTimerRunning = false; // tracks if timer has started running or not. We'll use this so that if user clicks start timer multiple times, the timing is not affected
let isBreakTime = false; //tracks if time for break(whether short/long) or not 
let timerInterval;

function setTimer(){
    workTime = userWorkTime.value * 60; //e.g user chooses 30mins. 30*60 = 1800s
    shortBreakTime = userShortBreakTime.value * 60; //e.g user chooses 7mins. 7*60 = 420s
    longBreakTime = userLongBreakTime.value * 60; //e.g user chooses 15mins. 15*60 = 900s
    duration = workTime;
    setTimerPage.style.display = 'none';
    pomodoroPage.style.display = 'block';

    updateDisplay();
}
//function to display timer
function updateDisplay(){
    let minutes = Math.floor(duration / 60);
    let seconds = duration % 60;
    minutes = (minutes < 10) ? "0" + minutes : minutes;//so that if u have 3 for example. it displays 03
    seconds = (seconds < 10) ? "0" + seconds : seconds;//so that if u have 8 for example. it displays 08
    pomodroTimer.textContent = `${minutes}:${seconds}`;
}
//function to reset the timer
function resetTimer(){
    startPausePlayBtn.textContent = `Start`;
    clearInterval(timerInterval);//stop timer
    //take everything back to default
    duration = workTime;
    pomodoroSessionCounter = 0;
    isTimerRunning = false; 
    isBreakTime = false; 
    updateDisplay();
}
//function to start the timer
function startTimer(){
    if(isTimerRunning == true) return; //If user clicks starts timer again when timer is already running. it doesn't do anything
    isTimerRunning = true; // cuz now you've started the timer

    timerInterval = setInterval(() => {
        duration--; //countdown every 1 second
        updateDisplay();
        
        if(duration <= 0){
            clearInterval(timerInterval); //stop timer
            isTimerRunning = false; //cuz now the timer has stopped

            /* Here, at first isBreakTime = false. so when you check if(!isBreakTime). which is basically if(true) so the code in the if block will execute. the code in the if block sets isBreakTime to true(cuz it is breaktime) sets duration to either short/long break. pomodoro does 25 min workTime, 5min break time. 4 times then one 15min long break time. so we check if we've done 4 sessions already, if we have then duration is long break other wise short break. then when we star the timer again. Now the duration is either short/long break. then when you check if (!isBreakTime) which is if(false) so then the else block executes. that block sets duration to work time and isBreaktime to false. so as we always start timer. this loop just continues!*/
            if(!isBreakTime){
                isBreakTime = true;
                workOverSound.play();//play ding sound when work is over and it's time for break
                pomodoroSessionCounter++;
                if(pomodoroSessionCounter % 4 == 0){
                    duration = longBreakTime;
                    sessionStatus.textContent = "LONG BREAK";
                }else{
                    duration = shortBreakTime;
                    sessionStatus.textContent = "SHORT BREAK";
                }
            }else{
                breakOverSound.play();//play ding sound when break is over and it's time for work
                isBreakTime = false;
                duration = workTime;
                sessionStatus.textContent = "WORK";
            }

            updateDisplay();
            startTimer(); //auto start timer again
        }
    },1000)

    
}

//when user clicks exit btn, takes them back to setting timers page and resets timer
exitBtn.addEventListener('click', () => {
    resetTimer();
    pomodoroPage.style.display = 'none';
    setTimerPage.style.display = 'block';
});
setTimerBtn.addEventListener('click', setTimer);
resetBtn.addEventListener('click', resetTimer);
startPausePlayBtn.addEventListener('click', () => {
    //handle pause/play
    if(!isTimerRunning){//when timer is running or shld start running. So this plays the timer
        startTimer();
        isTimerRunning = true;
        startPausePlayBtn.textContent = `Pause`; //it's running so what shld be displayed is pause aspa to pause it
    }else{//meaning timer is no longer running or shld stop running. So this pauses the timer
        clearInterval(timerInterval); //notice, i only stopped the timer without updating duration. allows it to start from where it stopped when the timer starts again
        isTimerRunning = false;
        startPausePlayBtn.textContent = `Play`; //it's not running so what shld be displayed is play aspa to resume the timer
    }
   
});