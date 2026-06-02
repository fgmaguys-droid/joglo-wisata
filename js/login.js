function login(event){

    event.preventDefault();

    let username = document.getElementById("username").value;
    let password = document.getElementById("password").value;

    let user = localStorage.getItem("username");
    let pass = localStorage.getItem("password");

    if(username == user && password == pass){

        alert("Login berhasil");

        window.location.href = "dashboard.html";

    } else {

        alert("Username atau password salah");

    }
}