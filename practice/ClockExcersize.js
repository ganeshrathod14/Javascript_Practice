updateclock = () => {
  let now = new Date();

  let hours = now.getHours();
  let minute = now.getMinutes();
  let sec = now.getSeconds();
//   let milisec = now.getMilliseconds();
  let ampm = hours >= 12 ? "PM" : "AM";
  let day = now.getDate();
  let month = now.getMonth() + 1;
  let year = now.getFullYear();


    hours = hours < 10 ? "0" + hours : hours;
    minute = minute < 10 ? "0" + minute : minute;
    sec = sec < 10 ? "0" + sec : sec;
    hours = hours % 12 || 12;

  let time = `${day}/${month}/${year}  ${hours}:${minute}:${sec}:${ampm}`;

  document.getElementById("clock").innerHTML = time;
};

setInterval(updateclock, 1000);
updateclock();
