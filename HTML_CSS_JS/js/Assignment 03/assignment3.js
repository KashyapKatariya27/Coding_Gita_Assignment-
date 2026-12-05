let count = 0;

function changeBox() {
    let box = document.getElementById("box");

    if (count == 0) {
        box.innerHTML = "Welcome to JavaScript!";
        box.style.backgroundColor = "lightgray";
        count = 1;
    }
    else {
        box.innerHTML = "Hello! This is my box.";
        box.style.backgroundColor = "white";
        count = 0;
    }
}