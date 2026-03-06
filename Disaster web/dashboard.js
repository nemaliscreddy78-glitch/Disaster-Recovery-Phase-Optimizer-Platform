let phases = JSON.parse(localStorage.getItem("phases")) || [];
let disasters = JSON.parse(localStorage.getItem("disasters")) || [];

function updateDashboard(){

let total = phases.length;
let critical = 0;
let time = 0;

phases.forEach(p => {

time += p.time;

if(p.priority >= 8){
critical++;
}

});

document.getElementById("totalPhases").textContent = total;
document.getElementById("criticalPhases").textContent = critical;
document.getElementById("totalTime").textContent = time + " hrs";

let progress = total ? Math.round((total - critical) / total * 100) : 0;
document.getElementById("progress").textContent = progress + "%";

document.getElementById("totalDisasters").textContent = disasters.length;

}

updateDashboard();

const alerts = [
"🚨 Flood warning issued",
"⚠ Power grid damage reported",
"🚑 Medical teams dispatched",
"🚧 Road clearance operations",
"🏗 Infrastructure repair started"
];

setInterval(()=>{

let list = document.getElementById("alertList");

let item = document.createElement("li");

item.textContent = alerts[Math.floor(Math.random()*alerts.length)];

item.className = "alert-high";

list.prepend(item);

if(list.children.length > 5){
list.removeChild(list.lastChild);
}

},5000);