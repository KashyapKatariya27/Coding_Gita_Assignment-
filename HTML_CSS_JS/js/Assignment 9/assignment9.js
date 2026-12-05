let quotes = [
    {
        text: "Never give up.",
        author: "Unknown"
    },
    {
        text: "Practice makes a man perfect.",
        author: "Unknown"
    },
    {
        text: "Believe in yourself.",
        author: "Unknown"
    },
    {
        text: "Work hard and achieve your goals.",
        author: "Unknown"
    },
    {
        text: "Time is precious.",
        author: "Unknown"
    }
];

function showQuote() {

    let random = Math.floor(Math.random() * quotes.length);

    document.getElementById("quote").innerHTML = quotes[random].text;

    document.getElementById("author").innerHTML = quotes[random].author;

}