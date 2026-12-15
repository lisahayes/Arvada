
var WATER_T1 = 6.50;
var WATER_T2 = 8.13;

var T1_LIMIT_BI = 30000;
var currentType = "drip";

function setType(type) {
  currentType = type;
  var panels = ["drip-panel","toilet-panel","trickle-panel","sprinkler-panel"];
  panels.forEach(function(p){ document.getElementById(p).style.display="none"; });
  document.getElementById(type+"-panel").style.display="block";
  document.querySelectorAll(".type-btn").forEach(function(b){ b.classList.remove("active"); });
  document.getElementById("btn-"+type).classList.add("active");
}

function setDrip(dpm) {
  document.getElementById("dripsMin").value = dpm;
}

function calcCost() {
  var fixtures = parseInt(document.getElementById("fixtureCount").value) || 1;
  var perDay = 0;
  var isOutdoor = false;

  if (currentType === "drip") {
    var dpm = parseFloat(document.getElementById("dripsMin").value) || 0;
    perDay = (dpm * 60 * 24) / 15140;
  } else if (currentType === "toilet") {
    perDay = parseFloat(document.getElementById("toiletGpd").value) || 480;
  } else if (currentType === "trickle") {
    var gph = parseFloat(document.getElementById("trickleGph").value) || 0;
    perDay = gph * 24;
  } else if (currentType === "sprinkler") {
    var sph = parseFloat(document.getElementById("sprinklerGph").value) || 60;
    perDay = sph * 24;
    isOutdoor = true;
  }

  perDay = perDay * fixtures;
  var perMonth = perDay * 30.44;
  var perYear = perDay * 365;
  var biMonthGal = perMonth * 2;

  var inT1 = Math.min(biMonthGal, T1_LIMIT_BI);
  var overT1 = Math.max(0, biMonthGal - T1_LIMIT_BI);
  var waterMonth = ((inT1/2)/1000)*WATER_T1 + ((overT1/2)/1000)*WATER_T2;
  var WASTE_RATE = parseFloat(document.getElementById("wasteRate").value) || 0; var wasteMonth = isOutdoor ? 0 : (perMonth/1000)*WASTE_RATE;
  var combined = waterMonth + wasteMonth;
  var bimonth = combined * 2;

  document.getElementById("res-gpd").textContent = perDay.toFixed(1);
  document.getElementById("res-gpm").textContent = perMonth.toFixed(0);
  document.getElementById("res-gpy").textContent = perYear.toFixed(0);
  document.getElementById("res-month").textContent = combined.toFixed(2); document.getElementById("res-month2").textContent = combined.toFixed(2);
  document.getElementById("res-year").textContent = (combined*12).toFixed(2);
  document.getElementById("res-bimonth").textContent = bimonth.toFixed(2);

  var tnode = document.getElementById("outdoor-note");
  tnode.style.display = isOutdoor ? "block" : "none";

  var tierNote = document.getElementById("tier-note2");
  if (biMonthGal > T1_LIMIT_BI) {
    tierNote.style.display = "block";
  } else {
    tierNote.style.display = "none";
  }

  document.getElementById("costResult2").classList.add("visible");
}

window.addEventListener("DOMContentLoaded", function() {
  document.getElementById("calcBtn2").addEventListener("click", calcCost);
  document.getElementById("btn-drip").addEventListener("click", function(){ setType("drip"); });
  document.getElementById("btn-toilet").addEventListener("click", function(){ setType("toilet"); });
  document.getElementById("btn-trickle").addEventListener("click", function(){ setType("trickle"); });
  document.getElementById("btn-sprinkler").addEventListener("click", function(){ setType("sprinkler"); });
  document.getElementById("drip-slow").addEventListener("click", function(){ setDrip(10); });
  document.getElementById("drip-steady").addEventListener("click", function(){ setDrip(60); });
  document.getElementById("drip-fast").addEventListener("click", function(){ setDrip(120); });
  document.getElementById("fixtureCount").value = 1;
});
