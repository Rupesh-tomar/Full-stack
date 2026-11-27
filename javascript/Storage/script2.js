function PasswordVisibility() {
    let password = document.getElementById("myPassword");
    let button = document.getElementById("PasswordControl");

    if (password.type === "password") {
        password.type = "text";
        button.innerHTML = '<i class="bi bi-eye-slash"></i>';
    } 
    else {
        password.type = "password";
        button.innerHTML = '<i class="bi bi-eye"></i>';
    }
}