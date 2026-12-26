function saveCity(city){
    localStorage.setItem("city", city);
}

function getCity(){
    return localStorage.getItem("city") || "Not found";
}

saveCity("Ahamdabad");
document.getElementById("cityOutput").textContent = getCity();
