const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const Order = require("./models/Order");

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Connect MongoDB
mongoose.connect("mongodb://127.0.0.1:27017/RestaurantDB")
.then(() => {
    console.log("MongoDB Connected");
})
.catch((err) => {
    console.log(err);
});

// Home Route
app.get("/", (req, res) => {
    res.send("Restaurant Backend Running");
});

// Menu Route
const menuRoutes = require("./routes/menuRoutes");
app.use("/menu", menuRoutes);

// Save Order
app.post("/order", async (req, res) => {

    try {

        const order = new Order(req.body);

        await order.save();

        res.json({
            message: "Order Saved Successfully"
        });

    } catch (err) {

        res.status(500).json({
            message: err.message
        });

    }

});

// View Orders
app.get("/orders", async (req, res) => {

    try {

        const orders = await Order.find().sort({ date: -1 });

        res.json(orders);

    } catch (err) {

        res.status(500).json({
            message: err.message
        });

    }

});

// Start Server
const PORT = 5000;

app.listen(PORT, () => {
    console.log(`Server Running on Port ${PORT}`);
});