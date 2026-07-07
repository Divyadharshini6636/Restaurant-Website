const mongoose = require("mongoose");

const orderSchema = new mongoose.Schema({

    customer: String,

    email: String,

    phone: String,

    payment: String,

    cart: Array,

    total: Number,

    date: {
        type: Date,
        default: Date.now
    }

});

module.exports = mongoose.model("Order", orderSchema);
function adminLogout() {
    localStorage.removeItem("adminLoggedIn");
    window.location.href = "admin-login.html";
}