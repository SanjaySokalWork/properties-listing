const User = require("./entities/User");
const bcrypt = require("bcrypt");
const connect = require("./db/connection");
const Property = require("./entities/Property");

// setup the database and default user and admin
const setup = async () => {
    await connect();
    // delete all users and properties
    await User.deleteMany({});
    await Property.deleteMany({});

    // create admin
    const existingAdmin = await User.findOne({ email: "admin@test.com" });
    if (!existingAdmin) {
        const hashedPassword = await bcrypt.hash("admin123", 10);
        await User.create({ name: "Admin", email: "admin@test.com", password: hashedPassword, role: "admin" });
        console.log("Admin created successfully");
    }

    // create user
    const existingUser = await User.findOne({ email: "user@test.com" });
    if (!existingUser) {
        const hashedPassword = await bcrypt.hash("user123", 10);
        await User.create({ name: "User", email: "user@test.com", password: hashedPassword, role: "user" });
        console.log("User created successfully");
    }

    // create properties
    const existingProperty = await Property.findOne({ title: "Property 1" });
    if (!existingProperty) {
        await Property.create({ title: "Property 1", price: 100000, image: "https://via.placeholder.com/300", description: "Property 1 description", location: "Location 1" });
        await Property.create({ title: "Property 2", price: 200000, image: "https://via.placeholder.com/300", description: "Property 2 description", location: "Location 2" });
        await Property.create({ title: "Property 3", price: 300000, image: "https://via.placeholder.com/300", description: "Property 3 description", location: "Location 3" });
        await Property.create({ title: "Property 4", price: 400000, image: "https://via.placeholder.com/300", description: "Property 4 description", location: "Location 4" });
        await Property.create({ title: "Property 5", price: 500000, image: "https://via.placeholder.com/300", description: "Property 5 description", location: "Location 5" });
        console.log("Properties created successfully");
    }
}

setup();
