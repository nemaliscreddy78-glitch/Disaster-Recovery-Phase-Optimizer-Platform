let phases = JSON.parse(localStorage.getItem("phases")) || [];

window.onload = function(){
displayPhases();
};


function addPhase(){

let name = document.getElementById("phaseName").value;

let time = parseInt(document.getElementById("recoveryTime").value);

let priority = parseInt(document.getElementById("priority").value);

if(!name || !time || !priority){

alert("Please fill all fields");

return;

}

let phase = {name,time,priority};

phases.push(phase);

localStorage.setItem("phases",JSON.stringify(phases));

displayPhases();

document.getElementById("phaseName").value="";
document.getElementById("recoveryTime").value="";
document.getElementById("priority").value="";

}



function optimizePhases(){

phases.sort((a,b)=>b.priority-a.priority);

displayPhases();

}



function displayPhases(){

let result=document.getElementById("result");

let totalTimeDisplay=document.getElementById("totalTime");

result.innerHTML="";

let total=0;

phases.forEach((phase,index)=>{

let li=document.createElement("li");

if(phase.priority>=8) li.classList.add("high");

else if(phase.priority>=4) li.classList.add("medium");

else li.classList.add("low");

li.innerHTML=`
Phase: ${phase.name} | Time: ${phase.time} hrs | Priority: ${phase.priority}

<div>

<button class="action-btn edit-btn" onclick="editPhase(${index})">Edit</button>

<button class="action-btn delete-btn" onclick="deletePhase(${index})">Delete</button>

</div>
`;

result.appendChild(li);

total+=phase.time;

});

totalTimeDisplay.innerText="Total Recovery Time : "+total+" hrs";

}



function deletePhase(index){

phases.splice(index,1);

localStorage.setItem("phases",JSON.stringify(phases));

displayPhases();

}



function editPhase(index){

let phase=phases[index];

document.getElementById("phaseName").value=phase.name;

document.getElementById("recoveryTime").value=phase.time;

document.getElementById("priority").value=phase.priority;

phases.splice(index,1);

localStorage.setItem("phases",JSON.stringify(phases));

displayPhases();

}



function clearPhases(){

if(confirm("Clear all phases?")){

phases=[];

localStorage.removeItem("phases");

displayPhases();

}

}