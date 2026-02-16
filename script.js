// =======================
// GET ALL ELEMENTS
// =======================

let grossInput = document.getElementById("grossSalary");
let allowanceInput = document.getElementById("allowances");
let deductionInput = document.getElementById("deductions");

let calcBtn = document.getElementById("calculateBtn");
let resetBtn = document.getElementById("resetBtn");
let clearHistoryBtn = document.getElementById("clearHistoryBtn");

let grossDisplay = document.getElementById("grossResult");
let payeDisplay = document.getElementById("payeResult");
let netDisplay = document.getElementById("netResult");

let historyList = document.getElementById("historyList");


// =======================
// PAYE CALCULATION FUNCTION
// =======================

function calculatePAYE(amount) {

    let tax = 0;

    if (amount > 5100) {
        let band2 = Math.min(amount - 5100, 2000);
        tax += band2 * 0.20;
    }

    if (amount > 7100) {
        let band3 = Math.min(amount - 7100, 2100);
        tax += band3 * 0.30;
    }

    if (amount > 9200) {
        let band4 = amount - 9200;
        tax += band4 * 0.37;
    }

    return tax;
}


// =======================
// UPDATE TAX TABLE
// =======================

function updateTaxTable(gross) {

    let remaining = gross;

    let b1 = Math.min(remaining, 5100);
    remaining -= b1;

    let b2 = Math.min(Math.max(remaining, 0), 2000);
    remaining -= b2;

    let b3 = Math.min(Math.max(remaining, 0), 2100);
    remaining -= b3;

    let b4 = Math.max(remaining, 0);

    document.getElementById("band1Income").textContent = b1.toFixed(2);
    document.getElementById("band2Income").textContent = b2.toFixed(2);
    document.getElementById("band3Income").textContent = b3.toFixed(2);
    document.getElementById("band4Income").textContent = b4.toFixed(2);

    document.getElementById("band2Tax").textContent = (b2 * 0.20).toFixed(2);
    document.getElementById("band3Tax").textContent = (b3 * 0.30).toFixed(2);
    document.getElementById("band4Tax").textContent = (b4 * 0.37).toFixed(2);
}


// =======================
// SIMPLE ANIMATION
// =======================

function showResult(element, value) {
    element.textContent = "ZMW " + value.toFixed(2);
}


// =======================
// SAVE HISTORY
// =======================

function saveHistory(gross, paye, net) {

    let history = JSON.parse(localStorage.getItem("payeHistory")) || [];

    history.unshift({
        gross: gross.toFixed(2),
        paye: paye.toFixed(2),
        net: net.toFixed(2)
    });

    if (history.length > 10) history.pop();

    localStorage.setItem("payeHistory", JSON.stringify(history));

    loadHistory();
}


// =======================
// LOAD HISTORY
// =======================

function loadHistory() {

    let history = JSON.parse(localStorage.getItem("payeHistory")) || [];

    historyList.innerHTML = "";

    history.forEach(item => {
        let li = document.createElement("li");
        li.textContent = "Gross: ZMW " + item.gross +
                         " | PAYE: ZMW " + item.paye +
                         " | Net: ZMW " + item.net;
        historyList.appendChild(li);
    });
}


// =======================
// CALCULATE BUTTON
// =======================

calcBtn.onclick = function () {

    let gross = parseFloat(grossInput.value);
    let allowances = parseFloat(allowanceInput.value) || 0;
    let deductions = parseFloat(deductionInput.value) || 0;

    if (isNaN(gross) || gross <= 0) {
        alert("Please enter a valid gross salary");
        return;
    }

    let totalGross = gross + allowances;

    let paye = calculatePAYE(totalGross);
    let net = totalGross - paye - deductions;

    showResult(grossDisplay, totalGross);
    showResult(payeDisplay, paye);
    showResult(netDisplay, net);

    updateTaxTable(totalGross);
    saveHistory(totalGross, paye, net);
};


// =======================
// RESET BUTTON
// =======================

resetBtn.onclick = function () {

    grossInput.value = "";
    allowanceInput.value = "";
    deductionInput.value = "";

    grossDisplay.textContent = "-";
    payeDisplay.textContent = "-";
    netDisplay.textContent = "-";

    document.querySelectorAll(".tax-table td[id]").forEach(cell => {
        cell.textContent = "0";
    });
};


// =======================
// CLEAR HISTORY
// =======================

clearHistoryBtn.onclick = function () {
    if (confirm("Clear all history?")) {
        localStorage.removeItem("payeHistory");
        loadHistory();
    }
};


// =======================
// LOAD HISTORY ON START
// =======================

loadHistory();


