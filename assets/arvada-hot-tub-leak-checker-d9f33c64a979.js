
// ── All functions global, defined before HTML ──
var WATER_T1_HT = 6.50; // City of Arvada 2026 Tier 1 (estimate)

function calcHotTub() {
  var sizeVal = document.getElementById("tubSize").value;
  var custGal = parseFloat(document.getElementById("customGal").value) || 300;
  var containerDrop = parseFloat(document.getElementById("containerDrop").value);
  var tubDrop = parseFloat(document.getElementById("tubDrop").value);
  var jetsYes = document.getElementById("jetsYes").checked;

  var box = document.getElementById("htResult");
  box.classList.remove("visible");

  if (isNaN(containerDrop) || isNaN(tubDrop)) return;

  var surfaceArea;
  if (sizeVal === "small") surfaceArea = 18;
  else if (sizeVal === "medium") surfaceArea = 28;
  else if (sizeVal === "large") surfaceArea = 35;
  else surfaceArea = custGal / 7.5;

  var leakDrop = Math.max(0, tubDrop - containerDrop);
  var gallonsPerDay = surfaceArea * leakDrop * 0.6233;
  var perMonth = gallonsPerDay * 30.44;
  var waterCostMonth = (perMonth / 1000) * WATER_T1_HT;
  var bimonth = waterCostMonth * 2;

  document.getElementById("htEvapLine").textContent = containerDrop.toFixed(2);
  document.getElementById("htLeakDrop").textContent = leakDrop.toFixed(2);
  document.getElementById("htGpd").textContent = gallonsPerDay.toFixed(1);
  document.getElementById("htCostMo").textContent = waterCostMonth.toFixed(2);
  document.getElementById("htBimonth").textContent = bimonth.toFixed(2);

  var verdEl = document.getElementById("htVerdict");
  var vClass, vText;
  if (leakDrop <= 0) {
    vClass = "verd-ok";
    vText = "No leak detected beyond evaporation. Arvada hot tubs can lose up to 1 to 2 inches per week to evaporation, more in dry Front Range winters. Check pump area, jet fittings, and shell seal if the level keeps dropping.";
  } else if (leakDrop <= 0.25 && jetsYes) {
    vClass = "verd-border";
    vText = "Borderline. Retest with jets OFF for a cleaner reading. Jet turbulence can inflate the apparent drop.";
  } else if (leakDrop <= 0.25) {
    vClass = "verd-minor";
    vText = "Minor leak possible. Check pump housing, jet fittings, and shell seal for drips or mineral deposits.";
  } else {
    vClass = "verd-active";
    vText = "Active leak likely. The tub dropped significantly more than the container. Call for professional <a href='/services/hot-tub-and-spa-leak-detection-and-repair'>hot tub leak detection</a>.";
  }
  verdEl.className = "verdict " + vClass;
  verdEl.innerHTML = vText;

  box.classList.add("visible");
}

window.addEventListener("DOMContentLoaded", function() {
  document.getElementById("htCalcBtn").addEventListener("click", calcHotTub);
  document.getElementById("tubSize").addEventListener("change", function() {
    document.getElementById("customGalRow").style.display = this.value === "custom" ? "block" : "none";
  });
});
