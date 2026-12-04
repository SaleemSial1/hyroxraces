/* HYROX time calculator. Runs entirely in the browser; nothing is sent
   anywhere. Predict mode sums 8 runs + 8 stations + roxzone. Plan mode
   takes a target finish and a division, subtracts that division's typical
   station times and the roxzone, and divides the rest by 8 for the run
   pace. Runs are spread with a 7 percent compromise effect: run 1 is
   about 7 percent faster than the average pace and run 8 about 7 percent
   slower. Roxzone time is shared across the 8 runs in the split table,
   so the clock matches the finish time. */
(function () {
  "use strict";

  var STATIONS = [
    "SkiErg",
    "Sled Push",
    "Sled Pull",
    "Burpee Broad Jumps",
    "Rowing",
    "Farmers Carry",
    "Sandbag Lunges",
    "Wall Balls"
  ];

  /* Typical station times in seconds, by division. Published typical
     times for major HYROX events. Use them as a starting point and edit
     any value to match your own training. */
  var PRESETS = {
    "open-men": [270, 180, 210, 270, 240, 150, 300, 380],
    "open-women": [320, 240, 270, 330, 280, 195, 360, 470],
    "pro-men": [220, 130, 150, 210, 195, 110, 240, 290],
    "pro-women": [270, 170, 195, 260, 235, 150, 295, 360]
  };

  var DEFAULT_ROXZONE = 420; /* 7:00 */
  var COMPROMISE = [-0.07, -0.05, -0.03, -0.01, 0.01, 0.03, 0.05, 0.07];

  function $(id) {
    return document.getElementById(id);
  }

  /* Parse "m:ss", "mm:ss", "h:mm:ss" or plain minutes into seconds.
     Returns null when the text is not a time. */
  function parseTime(text) {
    if (text === null || text === undefined) return null;
    var t = String(text).trim();
    if (!t) return null;
    var parts = t.split(":");
    var i, n;
    for (i = 0; i < parts.length; i++) {
      if (!/^\d+$/.test(parts[i])) return null;
    }
    if (parts.length === 1) {
      n = parseInt(parts[0], 10);
      return isNaN(n) ? null : n * 60;
    }
    if (parts.length === 2) {
      var m = parseInt(parts[0], 10);
      var s = parseInt(parts[1], 10);
      if (isNaN(m) || isNaN(s) || s > 59) return null;
      return m * 60 + s;
    }
    if (parts.length === 3) {
      var h = parseInt(parts[0], 10);
      var m2 = parseInt(parts[1], 10);
      var s2 = parseInt(parts[2], 10);
      if (isNaN(h) || isNaN(m2) || isNaN(s2) || m2 > 59 || s2 > 59) return null;
      return h * 3600 + m2 * 60 + s2;
    }
    return null;
  }

  /* Format seconds as h:mm:ss when an hour or more, else m:ss. */
  function fmt(sec) {
    sec = Math.round(sec);
    if (sec < 0) sec = 0;
    var h = Math.floor(sec / 3600);
    var m = Math.floor((sec % 3600) / 60);
    var s = sec % 60;
    var mm = (m < 10 ? "0" : "") + m;
    var ss = (s < 10 ? "0" : "") + s;
    if (h > 0) return h + ":" + mm + ":" + ss;
    return m + ":" + ss;
  }

  function esc(text) {
    return String(text)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;");
  }

  /* Build the 16-row split table. runs[i] is the pure run time for lap i
     and stations[i] the pure station time. roxzone is shared across the
     8 runs so the clock ends on the finish time. */
  function splitRows(runs, stations, roxzone) {
    var share = roxzone / 8;
    var clock = 0;
    var rows = "";
    var i;
    for (i = 0; i < 8; i++) {
      var runSplit = runs[i] + share;
      clock += runSplit;
      rows += "<tr><td>Run " + (i + 1) + " (1 km)</td><td class=\"time\">" +
        fmt(runSplit) + "</td><td class=\"time\">" + fmt(clock) + "</td></tr>";
      clock += stations[i];
      rows += "<tr><td>" + (i + 1) + ". " + esc(STATIONS[i]) + "</td><td class=\"time\">" +
        fmt(stations[i]) + "</td><td class=\"time\">" + fmt(clock) + "</td></tr>";
    }
    return rows;
  }

  function stationInputs(prefix) {
    var out = [];
    for (var i = 0; i < 8; i++) out.push($(prefix + "-" + i));
    return out;
  }

  function readStations(prefix) {
    var inputs = stationInputs(prefix);
    var times = [];
    for (var i = 0; i < 8; i++) {
      var v = parseTime(inputs[i].value);
      if (v === null || v < 30 || v > 900) return null;
      times.push(v);
    }
    return times;
  }

  function fillStations(prefix, seconds) {
    var inputs = stationInputs(prefix);
    for (var i = 0; i < 8; i++) inputs[i].value = fmt(seconds[i]);
  }

  function sum(arr) {
    var t = 0;
    for (var i = 0; i < arr.length; i++) t += arr[i];
    return t;
  }

  function showError(box, msg) {
    box.hidden = false;
    box.textContent = msg;
  }

  function hideError(box) {
    box.hidden = true;
    box.textContent = "";
  }

  /* ---------------- Predict mode ---------------- */
  function predict() {
    var err = $("predict-error");
    var out = $("predict-result");
    var pace = parseTime($("predict-pace").value);
    if (pace === null || pace < 180 || pace > 600) {
      out.hidden = true;
      showError(err, "Enter your average 1 km run pace as minutes and seconds, for example 5:30. It should sit between 3:00 and 10:00 per km.");
      return;
    }
    var stations = readStations("predict-station");
    if (stations === null) {
      out.hidden = true;
      showError(err, "Enter a time for each of the 8 stations as minutes and seconds, for example 4:30. Each one should sit between 0:30 and 15:00.");
      return;
    }
    var roxzone = parseTime($("predict-roxzone").value);
    if (roxzone === null || roxzone < 0 || roxzone > 1200) {
      out.hidden = true;
      showError(err, "Enter your roxzone total as minutes and seconds, for example 7:00. It should sit between 0:00 and 20:00.");
      return;
    }
    hideError(err);
    var runTotal = 8 * pace;
    var stationTotal = sum(stations);
    var finish = runTotal + stationTotal + roxzone;
    var runs = [];
    for (var i = 0; i < 8; i++) runs.push(pace);
    $("predict-finish").textContent = fmt(finish);
    $("predict-run").textContent = fmt(runTotal);
    $("predict-run-pace").textContent = fmt(pace) + " /km";
    $("predict-station-total").textContent = fmt(stationTotal);
    $("predict-roxzone-total").textContent = fmt(roxzone);
    $("predict-rows").innerHTML = splitRows(runs, stations, roxzone);
    out.hidden = false;
  }

  /* ---------------- Plan mode ---------------- */
  function plan() {
    var err = $("plan-error");
    var out = $("plan-result");
    var target = parseTime($("plan-target").value);
    if (target === null || target < 2700 || target > 10800) {
      out.hidden = true;
      showError(err, "Enter a target finish time between 45:00 and 3:00:00, for example 1:30:00.");
      return;
    }
    var division = $("plan-division").value;
    var stations = PRESETS[division];
    var roxzone = parseTime($("plan-roxzone").value);
    if (roxzone === null || roxzone < 0 || roxzone > 1200) {
      out.hidden = true;
      showError(err, "Enter your roxzone total as minutes and seconds, for example 7:00. It should sit between 0:00 and 20:00.");
      return;
    }
    var stationTotal = sum(stations);
    var runTotal = target - stationTotal - roxzone;
    var avgPace = runTotal / 8;
    if (runTotal <= 0 || avgPace < 180) {
      out.hidden = true;
      showError(err, "That target is too fast for this division's typical station times. Either pick a slower target or enter faster station times in Predict mode first.");
      return;
    }
    hideError(err);
    var runs = [];
    for (var i = 0; i < 8; i++) runs.push(avgPace * (1 + COMPROMISE[i]));
    $("plan-pace").textContent = fmt(avgPace) + " /km";
    $("plan-run").textContent = fmt(runTotal);
    $("plan-station-total").textContent = fmt(stationTotal);
    $("plan-roxzone-total").textContent = fmt(roxzone);
    $("plan-rows").innerHTML = splitRows(runs, stations, roxzone);
    out.hidden = false;
  }

  /* ---------------- Tabs and presets ---------------- */
  function showTab(which) {
    var predict = which === "predict";
    $("tab-predict").classList.toggle("is-active", predict);
    $("tab-plan").classList.toggle("is-active", !predict);
    $("tab-predict").setAttribute("aria-selected", predict ? "true" : "false");
    $("tab-plan").setAttribute("aria-selected", predict ? "false" : "true");
    $("panel-predict").hidden = !predict;
    $("panel-plan").hidden = predict;
    if (predict) predict(); else plan();
  }

  function init() {
    if (!$("calculator")) return;
    /* Predict defaults: Open Men preset, 5:30 pace, 7:00 roxzone. */
    fillStations("predict-station", PRESETS["open-men"]);
    $("predict-pace").value = "5:30";
    $("predict-roxzone").value = fmt(DEFAULT_ROXZONE);
    $("plan-target").value = "1:30:00";
    $("plan-roxzone").value = fmt(DEFAULT_ROXZONE);

    $("tab-predict").addEventListener("click", function () { showTab("predict"); });
    $("tab-plan").addEventListener("click", function () { showTab("plan"); });

    $("predict-division").addEventListener("change", function () {
      fillStations("predict-station", PRESETS[this.value]);
      predict();
    });
    $("plan-division").addEventListener("change", plan);

    var predictInputs = ["predict-pace", "predict-roxzone"];
    for (var i = 0; i < 8; i++) predictInputs.push("predict-station-" + i);
    predictInputs.forEach(function (id) {
      $(id).addEventListener("input", predict);
    });
    ["plan-target", "plan-roxzone"].forEach(function (id) {
      $(id).addEventListener("input", plan);
    });

    predict();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
