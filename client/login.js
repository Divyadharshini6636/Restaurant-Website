function login() {

    const email = document.getElementById("email").value.trim();
    const password = document.getElementById("password").value.trim();

    if (email === "" || password === "") {
        showPopup("❌ Please fill all fields.");
        return;
    }

    const user = JSON.parse(localStorage.getItem("user"));

    if (!user) {
        showPopup("❌ No account found. Please Sign Up first.");
        return;
    }

    if (email === user.email && password === user.password) {

        localStorage.setItem("loggedInUser", JSON.stringify(user));

        showPopup("✅ Login Successful!");

        // Clear login form
        document.getElementById("email").value = "";
        document.getElementById("password").value = "";

        setTimeout(() => {
            window.location.href = "index.html";
        }, 1500);

    } else {

        showPopup("❌ Invalid Email or Password");

    }

}

// Popup Function
function showPopup(message) {

    document.getElementById("popupMessage").innerHTML = message;
    document.getElementById("popup").style.display = "block";

}

// Close Popup
function closePopup() {

    document.getElementById("popup").style.display = "none";

}