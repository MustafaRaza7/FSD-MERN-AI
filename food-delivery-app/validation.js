function validate() {

    let email = document.getElementById("emailId").value.trim();
    let password = document.getElementById("password").value.trim();

    let emailError = document.getElementById("emailError");
    let passwordError = document.getElementById("passwordError");

    emailError.classList.add("hidden");
    passwordError.classList.add("hidden");

    if (email === "") {
        emailError.innerText = "Email is required";
        emailError.classList.remove("hidden");
        return false;
    }

    if (password === "") {
        passwordError.innerText = "Password is required";
        passwordError.classList.remove("hidden");
        return false;
    }

    let users = [
        { email: "admin@gmail.com", password: "admin123" },
        { email: "shoaib@gmail.com", password: "shoaib123" },
        { email: "mustafa@gmail.com", password: "mustafa123" }
    ];

    let user = users.find(
        u => u.email === email && u.password === password
    );

    if (!user) {
        alert("Invalid email or password");
        return false;
    }

    sessionStorage.setItem("user", email);
    window.location.href = "dashboard.html";
    return false;
}
