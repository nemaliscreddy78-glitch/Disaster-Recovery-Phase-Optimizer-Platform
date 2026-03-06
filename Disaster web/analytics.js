const pie = document.getElementById("pieChart");

new Chart(pie, {

type: "doughnut",

data: {

labels: ["Critical","High","Medium","Low"],

datasets: [{
data: [2,3,2,1],

backgroundColor:[
"#ff3b3b",
"#ff9f1a",
"#ffd32a",
"#2ec4b6"
]

}]

},

options:{
plugins:{
legend:{
labels:{color:"white"}
}
}
}

});


const bar = document.getElementById("barChart");

new Chart(bar,{

type:"bar",

data:{

labels:[
"Emergency Response",
"Damage Assessment",
"Temporary Shelter",
"Infrastructure Repair",
"Community Rebuild",
"Economic Recovery",
"Resilience Planning"
],

datasets:[{

label:"Days",

data:[7,14,30,90,180,365,120],

backgroundColor:[
"#ff3b3b",
"#ff6b6b",
"#ff9f1a",
"#feca57",
"#ffd32a",
"#fbc531",
"#2ec4b6"
]

}]

},

options:{
indexAxis:"y",

scales:{
x:{
ticks:{color:"white"}
},
y:{
ticks:{color:"white"}
}
},

plugins:{
legend:{display:false}
}

}

});