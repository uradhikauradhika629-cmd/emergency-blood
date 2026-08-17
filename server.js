 const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());
app.use(express.static("public"))
app.get("/",(req,res)=>{
    res.sendFile(_dirname+"/public/index.html");
});

// Temporary database
let donors = [];
let requests = [];

// ================= DONOR APIs =================

// Create donor
app.post("/api/donors", (req, res) => {

    const { name, bloodGroup, phone, location, availability } = req.body;

    if (!name || !bloodGroup || !phone || !location) {
        return res.status(400).json({
            message: "Please provide all donor details"
        });
    }

    const donor = {
        id: Date.now(),
        name,
        bloodGroup,
        phone,
        location,
        availability: availability || "Available"
    };

    donors.push(donor);

    res.status(201).json({
        message: "Donor created successfully",
        donor
    });
});


// Get all donors
app.get("/api/donors", (req, res) => {
    res.json(donors);
});


// Get donor by ID
app.get("/api/donors/:id", (req, res) => {

    const donor = donors.find(
        d => d.id == req.params.id
    );

    if (!donor) {
        return res.status(404).json({
            message: "Donor not found"
        });
    }

    res.json(donor);
});


// Update donor
app.put("/api/donors/:id", (req, res) => {

    const donor = donors.find(
        d => d.id == req.params.id
    );

    if (!donor) {
        return res.status(404).json({
            message: "Donor not found"
        });
    }

    donor.name = req.body.name || donor.name;
    donor.bloodGroup = req.body.bloodGroup || donor.bloodGroup;
    donor.phone = req.body.phone || donor.phone;
    donor.location = req.body.location || donor.location;
    donor.availability =
        req.body.availability || donor.availability;

    res.json({
        message: "Donor updated successfully",
        donor
    });
});


// Delete donor
app.delete("/api/donors/:id", (req, res) => {

    const index = donors.findIndex(
        d => d.id == req.params.id
    );

    if (index === -1) {
        return res.status(404).json({
            message: "Donor not found"
        });
    }

    donors.splice(index, 1);

    res.json({
        message: "Donor deleted successfully"
    });
});


// ================= BLOOD REQUEST APIs =================

// Create emergency request
app.post("/api/requests", (req, res) => {

    const {
        patient,
        bloodGroup,
        quantity,
        hospital,
        location,
        requiredDate,
        description,
        contact
    } = req.body;

    if (
        !patient ||
        !bloodGroup ||
        !quantity ||
        !hospital ||
        !location ||
        !contact
    ) {
        return res.status(400).json({
            message: "Please provide all required details"
        });
    }

    const request = {
        id: Date.now(),
        patient,
        bloodGroup,
        quantity,
        hospital,
        location,
        requiredDate,
        description,
        contact,
        status: "Active"
    };

    requests.push(request);

    res.status(201).json({
        message: "Emergency request created successfully",
        request
    });
});


// Get all emergency requests
app.get("/api/requests", (req, res) => {
    res.json(requests);
});


// Get individual request
app.get("/api/requests/:id", (req, res) => {

    const request = requests.find(
        r => r.id == req.params.id
    );

    if (!request) {
        return res.status(404).json({
            message: "Request not found"
        });
    }

    res.json(request);
});


// Update request status
app.put("/api/requests/:id/status", (req, res) => {

    const request = requests.find(
        r => r.id == req.params.id
    );

    if (!request) {
        return res.status(404).json({
            message: "Request not found"
        });
    }

    if (!req.body.status) {
        return res.status(400).json({
            message: "Status is required"
        });
    }

    request.status = req.body.status;

    res.json({
        message: "Request status updated",
        request
    });
});


// Delete request
app.delete("/api/requests/:id", (req, res) => {

    const index = requests.findIndex(
        r => r.id == req.params.id
    );

    if (index === -1) {
        return res.status(404).json({
            message: "Request not found"
        });
    }

    requests.splice(index, 1);

    res.json({
        message: "Request deleted successfully"
    });
});


// ================= SERVER =================

app.listen(3000, () => {
    console.log("Server running on http://localhost:3000");
});