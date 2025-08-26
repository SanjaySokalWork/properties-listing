const express = require("express");
const router = express.Router();

const Property = require("../entities/Property");
const { isAdmin } = require("../auth/auth");

// add properties
router.post("/", isAdmin, async (req, res) => {
    const { title, price, image, description, location } = req.body;

    if (!title || !price || !image || !description || !location) {
        res.status(400).send("All fields are required");
    }

    const property = new Property({ title, price, image, description, location });
    await property.save();
    res.status(201).json(property);
})

// get all properties
router.get("/", async (req, res) => {
    const properties = await Property.find();
    res.status(200).json(properties);
})

// get property by id
router.get("/:id", async (req, res) => {
    const property = await Property.findById(req.params.id);
    if (!property) {
        res.status(404).send("Property not found");
    }
    res.status(200).json(property);
})

module.exports = router;