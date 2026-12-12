function kirimdata() {

    const username = document.getElementById("username").value;
    const password = document.getElementById("password").value;

    const user = "Yolanda febriyanti";
    const pass = "11122010";

    if(username == "" || password == "") {
        alert("Username atau Password tidak boleh kosong");
    } else if(username != user || password != pass) {
        alert("Username atau Password salah!");
    } else {
        alert("Login berhasil");

        window.location.href = "home.html";
    }

}
