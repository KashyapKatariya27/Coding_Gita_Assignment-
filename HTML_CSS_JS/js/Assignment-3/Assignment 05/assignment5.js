localStorage.setItem("profileName", "Kashyap");
localStorage.setItem("profileHobby", "Coding");
localStorage.setItem("profileCountry", "India");

document.getElementById("profile").innerHTML = `
  <p>Name: ${localStorage.getItem("profileName")}</p>
  <p>Hobby: ${localStorage.getItem("profileHobby")}</p>
  <p>Country: ${localStorage.getItem("profileCountry")}</p>
`;
