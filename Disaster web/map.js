let map = L.map('map').setView([20.5937, 78.9629], 5);

L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
maxZoom: 18
}).addTo(map);


let disasters = JSON.parse(localStorage.getItem("disasters")) || [];

function loadDisasters(){

disasters.forEach(d => {

let color;

if(d.severity=="high") color="red";
else if(d.severity=="medium") color="orange";
else color="green";

let marker = L.circleMarker([d.lat,d.lng],{

radius:10,
color:color,
fillColor:color,
fillOpacity:0.8

}).addTo(map);

marker.bindPopup(

"<b>"+d.name+"</b><br>Severity: "+d.severity

);

});

}

loadDisasters();



function addDisaster(){

let name=document.getElementById("disasterName").value;

let lat=parseFloat(document.getElementById("lat").value);

let lng=parseFloat(document.getElementById("lng").value);

let severity=document.getElementById("severity").value;

if(!name||!lat||!lng){

alert("Enter all fields");

return;

}

let disaster={name,lat,lng,severity};

disasters.push(disaster);

localStorage.setItem("disasters",JSON.stringify(disasters));

location.reload();
function centerIndia(){
map.setView([20.5937,78.9629],5);
}

}