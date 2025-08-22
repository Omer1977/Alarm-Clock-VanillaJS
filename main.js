const time = document.querySelector("#clock");
const date = document.querySelector("#date");
const alarmForm = document.querySelector("#alarm-form");
const alarmTimeInput = document.querySelector("#alarm-time");
const alarmsList = document.querySelector("#alarms-list");
const alarmSound = document.querySelector("#alarm-sound");

document.addEventListener("DOMContentLoaded", () => {
  const firstTime = new Date(Date.now()).toLocaleString();

  const splitTime = firstTime.split(" ");

  time.innerHTML = splitTime[1];
  date.innerHTML = splitTime[0];

  setInterval(() => {
    const firstTime = new Date(Date.now()).toLocaleString();

    const splitTime = firstTime.split(" ");

    time.innerHTML = splitTime[1];
    date.innerHTML = splitTime[0];

    if (alarms.includes(splitTime[1])) {
      alarmSound.play();
    }
  }, 1000);
});

var alarms = [];

alarmForm.addEventListener("submit", (e) => {
  e.preventDefault();

  const newAlarmTime = alarmTimeInput.value + ":00";

  if (!alarms.includes(newAlarmTime)) {
    alarms.push(newAlarmTime);
    renderAlarms();
  } else {
    alert("Bu alarm zaten eklenmiş!");
  }
});

const renderAlarms = () => {
  alarmsList.innerHTML = alarms.map((alarm) => `<li>${alarm}</li>`).join("");
};
