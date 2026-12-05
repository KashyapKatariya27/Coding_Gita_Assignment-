let count = 0;

function updateCounter() {
    let number = document.getElementById("number");

    number.innerHTML = count;

    if (count > 0) {
        number.style.color = "green";
    }
    else if (count < 0) {
        number.style.color = "red";
    }
    else {
        number.style.color = "black";
    }
}

function increase() {
    count++;
    updateCounter();
}

function decrease() {
    count--;
    updateCounter();
}

function reset() {
    count = 0;
    updateCounter();
}