const display = document.getElementById("display");
let justCalculated = false;

function append(value) {
    if (justCalculated && !"+-*/".includes(value)) {
        display.value = value;
        justCalculated = false;
        return;
    }

    if (display.value === "0") {
        display.value = value;
    } else {
        display.value += value;
    }
}

function clearDisplay() {
    display.value = "0";
    justCalculated = false;
}

function del() {
    display.value = display.value.slice(0, -1);
    if (display.value === "") {
        display.value = "0";
    }
}

function calculate() {
    try {
        display.value = eval(display.value);
        justCalculated = true; // Mark that "=" was pressed
    } catch {
        display.value = "Error";
        justCalculated = true;
    }
}