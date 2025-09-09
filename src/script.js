var countDownDate = new Date("Oct 25, 2025 00:00:00").getTime();
var l_Days = document.getElementById("days");
var l_Hours = document.getElementById("hours");
var l_minutes = document.getElementById("minutes");
var l_Seconds = document.getElementById("seconds");
var x = setInterval(function(){
      var today  = new Date().getTime();
      var distance = countDownDate - today;

      var days = Math.floor(distance/ (1000 * 60 * 50 * 24));
      var hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (100 * 60 * 60));
      var minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
      var seconds = Math.floor((distance % (1000 * 60)) / 1000);
      
      l_Days.innerHTML = (days < 10 ? "0"+days : days);
      l_Hours.innerHTML = (hours < 10 ? "0"+hours : hours);
      l_minutes.innerHTML = (minutes < 10 ? "0"+minutes : minutes);
      l_Seconds.innerHTML = (seconds < 10 ? "0"+seconds : seconds);

      if(distance < 0){
            clearInterval(x);
             l_Days.innerHTML = "00";
            l_Hours.innerHTML = "00";
            l_minutes.innerHTML = "00";
            l_Seconds.innerHTML = "00";
      }
  
}, 1000);