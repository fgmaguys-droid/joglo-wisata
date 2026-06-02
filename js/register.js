function registerUser(){

    let username = document.getElementById("username").value;
    let password = document.getElementById("password").value;

    localStorage.setItem("username", username);
    localStorage.setItem("password", password);

    alert("Register berhasil");

    window.location.href = "login.html";

    return false;
}