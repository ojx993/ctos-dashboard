function refreshCPU(){

  let cpu = Math.floor(Math.random() * 100);

  document.getElementById("cpu").innerText = cpu + "%";
}

function scanNetwork(){

  let ping = Math.floor(Math.random() * 100);

  document.getElementById("ping").innerText = ping + "ms";
}

function toggleAI(){

  let ai = document.getElementById("ai");

  if(ai.innerText == "READY"){
    ai.innerText = "RUNNING";
  }else{
    ai.innerText = "READY";
  }
}

function openCamera(){

  alert("Camera Opened");
}

console.log("ctOS Loaded");