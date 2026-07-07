const express = require("express");
const router = express.Router();

const Menu = require("../models/Menu");

// GET all menu items
router.get("/", async (req, res) => {
    try {
        const menu = await Menu.find();
        res.json(menu);
    } catch (err) {
        res.status(500).json({
            message: err.message
        });
    }
});

// Add new menu item
router.post("/", async (req, res) => {
    try {
        const menu = new Menu({
    name: req.body.name,
    price: req.body.price,
    category: req.body.category
});

        const savedMenu = await menu.save();

        res.status(201).json(savedMenu);

    } catch (err) {
        res.status(400).json({
            message: err.message
        });
    }
});
module.exports = router;