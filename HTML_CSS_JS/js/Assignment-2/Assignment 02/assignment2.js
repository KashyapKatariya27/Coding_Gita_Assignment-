function saveUsername(name){
    localStorage.setItem("username", name);
}
function getusername(){
    return localStorage.getItem("username");
}
saveUsername("kashyap");
console.log("Saved username: ", getusername());