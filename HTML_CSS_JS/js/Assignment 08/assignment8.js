let dark = false;

function changeMode() {

    if (dark == false) {

        document.body.style.backgroundColor = "black";
        document.body.style.color = "white";

        document.getElementById("btn").innerHTML = "Light Mode";

        dark = true;

    }
    else {

        document.body.style.backgroundColor = "white";
        document.body.style.color = "black";

        document.getElementById("btn").innerHTML = "Dark Mode";

        dark = false;

    }

}