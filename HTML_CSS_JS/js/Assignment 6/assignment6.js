document.addEventListener("keydown", function(event) {

    if (event.code == "Space") {

        let color = "#" + Math.floor(Math.random() * 16777215).toString(16);

        document.getElementById("box").style.backgroundColor = color;

    }

});