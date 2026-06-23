function login(){
    let loginUser = document.getElementById("loginUser").value
    let loginPass = document.getElementById("loginPass").value

// Get saved data from local Storage///

  let savedUser = localStorage.getItem("username");
  let savedPass = localStorage.getItem("password")


// /check Credential/////

if (loginUser === savedUser && loginPass === savedPass){

  document.getElementById("message").innerText =
  "Login Secces"

}



