function updateClock(){

let now = new Date();

document.getElementById("liveTime").innerHTML =
"Current Time: " + now.toLocaleString();

}

setInterval(updateClock,1000);
updateClock();


function loadAlerts(){

let alertList = document.getElementById("alertList");

let disasters = JSON.parse(localStorage.getItem("disasters")) || [];

alertList.innerHTML="";

disasters.slice(-5).reverse().forEach(d => {

let li=document.createElement("li");

li.innerHTML =
"⚠ "+d.name+" | Severity: "+d.severity;

alertList.appendChild(li);

});

}

loadAlerts();