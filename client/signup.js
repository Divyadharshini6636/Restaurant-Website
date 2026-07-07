function signup() {

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const phone = document.getElementById("phone").value.trim();
    const password = document.getElementById("password").value;
    const confirmPassword = document.getElementById("confirmPassword").value;

    if (name === "" || email === "" || phone === "" || password === "" || confirmPassword === "") {
        showPopup("❌ Please fill all fields.");
        return;
    }

    if (!/^[0-9]{10}$/.test(phone)) {
        showPopup("❌ Phone number must be exactly 10 digits.");
        return;
    }

    if (password !== confirmPassword) {
        showPopup("❌ Passwords do not match.");
        return;
    }

    const user = {
        name,
        email,
        phone,
        password
    };

    localStorage.setItem("user", JSON.stringify(user));

    showPopup("✅ Registration Successful!");

    setTimeout(() => {

        window.location.href = "login.html";

    }, 1500);

}

function showPopup(message) {

    document.getElementById("popupMessage").innerHTML = message;

    document.getElementById("popup").style.display = "block";

}

function closePopup() {

    document.getElementById("popup").style.display = "none";

}