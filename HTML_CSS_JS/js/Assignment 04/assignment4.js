function countCharacters() {
    let input = document.getElementById("input").value;

    let count = document.getElementById("count");

    count.innerHTML = "Characters: " + input.length;

    if (input.length > 40) {
        count.style.color = "red";
    }
    else {
        count.style.color = "black";
    }
}