
// ── All weights and calcRisk defined BEFORE any checkbox HTML ──
var W_q1 = 3;
var W_q2 = 3;
var W_q3 = 3;
var W_q4 = 3;
var W_q5 = 2;
var W_q6 = 2;
var W_q7 = 2;
var W_q8 = 2;
var W_q9 = 1;
var MAX_SCORE = 21;

function calcRisk() {
  var ids = ["q1","q2","q3","q4","q5","q6","q7","q8","q9"];
  var weights = [W_q1,W_q2,W_q3,W_q4,W_q5,W_q6,W_q7,W_q8,W_q9];
  var sum = 0;
  for (var i = 0; i < ids.length; i++) {
    var el = document.getElementById(ids[i]);
    if (el && el.checked) sum += weights[i];
  }

  // Update score display
  document.getElementById("scoreNum").textContent = sum;
  document.getElementById("scoreBar").style.width = ((sum / MAX_SCORE) * 100) + "%";

  // Risk band
  var bandEl = document.getElementById("riskBand");
  var notesEl = document.getElementById("riskNotes");
  var cls, txt, notes = "";

  if (sum <= 2) {
    cls = "risk-low";
    txt = "Low Risk (Score: " + sum + " / " + MAX_SCORE + ")";
    notes = "Likely not a slab leak. Check simpler sources first and try the <a href='/hidden-water-leak-detector'>Hidden Water Leak Detector</a>.";
  } else if (sum <= 6) {
    cls = "risk-mod";
    txt = "Moderate Risk (Score: " + sum + " / " + MAX_SCORE + ")";
    notes = "Some signs present. A professional check is worthwhile before the problem grows.<br><br>" +
            "Arvada infrastructure note: much of the city was built in the 1960s and 1980s, and many homes in Olde Town, Lake Arbor, and Allendale still have copper supply lines 40 to 60 years old. Because Arvada bills bimonthly, a slab leak may run for weeks before the bill signals a problem.<br><br>" +
            "<strong>Mold risk:</strong> A slab leak that saturates the subfloor can create conditions for mold growth within 72 hours. Catching and repairing it early is the difference between a repair bill and a remediation project.";
  } else if (sum <= 12) {
    cls = "risk-high";
    txt = "High Risk (Score: " + sum + " / " + MAX_SCORE + ")";
    notes = "Multiple strong indicators. Recommend acoustic or electronic detection soon.<br><br>" +
            "Arvada infrastructure note: copper systems from the 1960s to 1980s are now 40 to 60 years old and in the peak failure window. Because Arvada bills bimonthly, a slab leak may run for weeks before the bill signals a problem.<br><br>" +
            "<strong>Mold risk:</strong> A slab leak that saturates the subfloor can create conditions for mold growth within 72 hours of the moisture reaching the surface.<br><br>" +
            "<strong>Insurance note:</strong> If you plan to file a homeowners insurance claim, document these symptoms with dates and photos now. Arvada insurance claims for water leaks are often affected by gaps in documentation.";
  } else {
    cls = "risk-vhigh";
    txt = "Very High Risk (Score: " + sum + " / " + MAX_SCORE + ")";
    notes = "Strong indicators of an active slab leak. Shut off your main if you hear running water and call now.<br><br>" +
            "Arvada infrastructure note: copper systems from the 1960s to 1980s are now 40 to 60 years old and at high risk. Because Arvada bills bimonthly, a slab leak may run for weeks before the bill signals a problem.<br><br>" +
            "<strong>Mold risk:</strong> A slab leak that saturates the subfloor can create conditions for mold growth within 72 hours. Every day of delay increases remediation risk.<br><br>" +
            "<strong>Insurance note:</strong> If you plan to file a homeowners insurance claim, document these symptoms with dates and photos now. Arvada insurance claims for water leaks are often affected by gaps in documentation.<br><br>" +
            "Professional detection is non-invasive. Acoustic, electronic, and thermal imaging methods locate the leak before any concrete is opened. Call <a href='tel:+13035523896'>(303) 552-3896</a> to schedule non-invasive detection.";
  }

  bandEl.className = "risk-band " + cls;
  bandEl.innerHTML = "<strong>" + txt + "</strong>";
  notesEl.innerHTML = notes ? "<div class=\"risk-note\">" + notes + "</div>" : "";
}

window.addEventListener("DOMContentLoaded", function() {
  var ids = ["q1","q2","q3","q4","q5","q6","q7","q8","q9"];
  ids.forEach(function(id) {
    var el = document.getElementById(id);
    if (el) el.addEventListener("change", calcRisk);
  });
  calcRisk(); // init
});
