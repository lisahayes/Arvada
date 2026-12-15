
// ── Global freeze risk function defined before any HTML ──
function calculateFreezeRisk() {
  var temp = parseFloat(document.getElementById("tempF").value);
  var wind = parseFloat(document.getElementById("windMph").value) || 0;
  var loc = document.getElementById("pipeLocation").value;
  var insulated = document.querySelector("input[name=insulated]:checked").value;
  var drip = document.querySelector("input[name=drip]:checked").value;

  if (isNaN(temp)) {
    document.getElementById("freezeResult").innerHTML = "<p style=\"color:#991b1b;font-weight:600\">Please enter the overnight low temperature.</p>";
    return;
  }

  // Base risk
  var risk; // 0=None,1=Low,2=Mod,3=High,4=Severe
  if (temp > 32) risk = 0;
  else if (temp >= 25) risk = 1;
  else if (temp >= 10) risk = 2;
  else risk = 3;

  // Adjust up only when base risk > 0 (physically impossible to freeze at >32F)
  if (risk > 0) {
    if ((loc === "exterior" || loc === "crawlspace" || loc === "outdoor") && insulated === "no") {
      risk = Math.min(4, risk + 1);
    }
    if (wind >= 15 && (loc === "crawlspace" || loc === "outdoor" || loc === "exterior")) {
      risk = Math.min(4, risk + 1);
    }
  }
  // Adjust down: drip (only matters when risk > 0)
  if (drip === "yes" && risk > 0) {
    risk = Math.max(0, risk - 1);
  }

  var labels = ["None","Low","Moderate","High","Severe"];
  var badges = ["badge-none","badge-low","badge-mod","badge-high","badge-severe"];
  var timeWindows = [
    "No freeze risk at this temperature.",
    "Outdoor pipes and hose bibs at risk after 6 to 10 hours of exposure.",
    "Crawl space and exterior wall pipes can freeze in 2 to 5 hours. Act now.",
    "Exposed pipes can freeze in under 2 hours at this temperature with wind. Act immediately.",
    "Severe risk. Arvada regularly sees sub-10 degree temperatures in winter. Act immediately."
  ];
  var arvadaNotes = [
    "",
    "",
    "Arvada sits at 5,354 feet on the Front Range. Elevation and open-prairie location mean wind-driven cold snaps can arrive quickly. Crawl space homes are the most common failure point in Arvada.",
    "Arvada sits at 5,354 feet on the Front Range, and wind-driven cold snaps can arrive faster than forecast. Crawl space homes are the most common failure point. Act now.",
    "Arvada sits at 5,354 feet and regularly experiences nights below 0 degrees from November through March. At this risk level, immediate action is required."
  ];

  var label = labels[risk];
  var badge = badges[risk];
  var time = timeWindows[risk];
  var note = arvadaNotes[risk];

  var checklistHTML = "";
  if (risk >= 1) {
    checklistHTML = "<h3>Prevention Checklist</h3><ul class=\"checklist\">" +
      "<li>Let cold-water faucets drip (one drip per second) on overnight cold nights</li>" +
      "<li>Open cabinet doors under sinks on exterior walls</li>" +
      "<li>Keep heat at or above 55 degrees even when away</li>" +
      "<li>Disconnect and drain garden hoses tonight</li>" +
      "<li>Cover outdoor hose bibs with foam insulation covers</li>" +
      "<li>Know where your main water shutoff valve is before you need it</li>" +
      "</ul>";
  }

  var burstHTML = "";
  if (risk >= 2) {
    burstHTML = "<div class=\"burst-box\"><strong>If a pipe already froze or burst:</strong> Shut off the main immediately. Open a faucet to relieve pressure. Use a hair dryer or heating pad on the frozen section, never an open flame. Then call <a href=\"tel:+13035523896\">(303) 552-3896</a>.</div>";
  }

  var bimonthHTML = "";
  if (risk >= 2) {
    bimonthHTML = "<div class=\"bimonth-note\">A burst pipe that runs water for days before you notice can add significant cost to your next bill. Because Arvada bills every 2 months, a January burst pipe may not show its full cost until the March statement arrives.</div>";
  }

  document.getElementById("freezeResult").innerHTML =
    "<div class=\"risk-badge " + badge + "\">" + label + " Freeze Risk</div>" +
    "<p>" + time + "</p>" +
    (note ? "<p style=\"margin-top:.5rem\">" + note + "</p>" : "") +
    checklistHTML +
    burstHTML +
    bimonthHTML;
}

window.addEventListener("DOMContentLoaded", function() {
  document.getElementById("freezeBtn").addEventListener("click", calculateFreezeRisk);

  // Try Open-Meteo forecast for Arvada (fail silently)
  fetch("https://api.open-meteo.com/v1/forecast?latitude=39.8028&longitude=-105.0875&daily=temperature_2m_min,wind_speed_10m_max&temperature_unit=fahrenheit&wind_speed_unit=mph&timezone=America%2FDenver")
    .then(function(r) { return r.json(); })
    .then(function(d) {
      if (d && d.daily && d.daily.temperature_2m_min && d.daily.temperature_2m_min[0] !== undefined) {
        var minTemp = Math.round(d.daily.temperature_2m_min[0]);
        var maxWind = Math.round(d.daily.wind_speed_10m_max[0] || 0);
        document.getElementById("tempF").value = minTemp;
        document.getElementById("windMph").value = maxWind;
        var wb = document.getElementById("weatherBar");
        wb.textContent = "Live Arvada forecast loaded: overnight low " + minTemp + "F, wind up to " + maxWind + " mph. Edit below if needed.";
        wb.classList.add("show");
      }
    })
    .catch(function() { /* silent fail; user enters manually */ });
});
