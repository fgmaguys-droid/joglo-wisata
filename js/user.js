let user = JSON.parse(localStorage.getItem("userlogin"))

if (!user) {
    alert("silahkan login terlebih dahulu")
    window.location.href="login.html"

    document.getElementById("welcome").innerHTML =
    "Selamat Datang, " = user.nama
}