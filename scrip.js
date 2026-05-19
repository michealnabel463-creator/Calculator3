let display = document.getElementById("display");
let historyList = document.getElementById("historyList");

function appendValue(value) {

    let lastChar = display.value.slice(-1);

    if (
        ['+', '-', '*', '/', '%'].includes(lastChar) &&
        ['+', '-', '*', '/', '%'].includes(value)
    ) {
        return;
    }

    display.value += value;
}

function clearDisplay() {
    display.value = "";
}

function deleteLast() {
    display.value = display.value.slice(0, -1);
}

function calculate() {

    try {

        let expression = display.value;

        if (expression === "") {
            return;
        }

        let result = eval(expression);

        addToHistory(expression + " = " + result);

        display.value = result;

    } catch {

        display.value = "Error";

    }
}

function square() {

    try {

        let value = Number(display.value);

        display.value = value * value;

    } catch {

        display.value = "Error";

    }
}

function sqrtValue() {

    try {

        let value = Number(display.value);

        if (value < 0) {

            display.value = "Invalid";

            return;
        }

        display.value = Math.sqrt(value);

    } catch {

        display.value = "Error";

    }
}

function addToHistory(operation) {

    let li = document.createElement("li");

    li.textContent = operation;

    historyList.prepend(li);
}

document.addEventListener("keydown", function(event) {

    let key = event.key;

    if (!isNaN(key) || ['+', '-', '*', '/', '.', '%'].includes(key)) {

        appendValue(key);

    } else if (key === "Enter") {

        calculate();

    } else if (key === "Backspace") {

        deleteLast();

    } else if (key === "Escape") {

        clearDisplay();

    }
});