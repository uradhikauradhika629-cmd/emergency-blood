let donors = [];
let requests = [];

// Add donor
function addDonor() {

    let name = document.getElementById("name").value;
    let bloodGroup = document.getElementById("bloodGroup").value;
    let phone = document.getElementById("phone").value;
    let location = document.getElementById("location").value;
    let availability = document.getElementById("availability").value;

    if (!name || !bloodGroup || !phone || !location || !availability) {
        alert("Please fill all donor details");
        return;
    }

    let donor = {
        id: Date.now(),
        name: name,
        bloodGroup: bloodGroup,
        phone: phone,
        location: location,
        availability: availability
    };

    donors.push(donor);

    alert("Donor registered successfully!");

    displayDonors();

    document.getElementById("name").value = "";
    document.getElementById("bloodGroup").value = "";
    document.getElementById("phone").value = "";
    document.getElementById("location").value = "";
    document.getElementById("availability").value = "";
}


// Display donors
function displayDonors() {

    let list = document.getElementById("donorList");

    list.innerHTML = "<h2>Available Donors</h2>";

    donors.forEach(function(donor) {

        if (donor.availability === "Available") {

            list.innerHTML += `
                <div class="card">
                    <b>Name:</b> ${donor.name}<br>
                    <b>Blood Group:</b> ${donor.bloodGroup}<br>
                    <b>Phone:</b> ${donor.phone}<br>
                    <b>Location:</b> ${donor.location}<br>
                    <b>Status:</b> ${donor.availability}
                </div>
            `;
        }
    });
}


// Search donor
function searchDonor() {

    let blood = document.getElementById("searchBlood").value;

    let list = document.getElementById("donorList");

    list.innerHTML = "<h2>Search Results</h2>";

    donors.forEach(function(donor) {

        if (
            donor.availability === "Available" &&
            (blood === "" || donor.bloodGroup === blood)
        ) {

            list.innerHTML += `
                <div class="card">
                    <b>Name:</b> ${donor.name}<br>
                    <b>Blood Group:</b> ${donor.bloodGroup}<br>
                    <b>Phone:</b> ${donor.phone}<br>
                    <b>Location:</b> ${donor.location}
                </div>
            `;
        }
    });
}


// Create emergency request
function createRequest() {

    let patient = document.getElementById("patient").value;
    let hospital = document.getElementById("hospital").value;
    let blood = document.getElementById("requiredBlood").value;
    let quantity = document.getElementById("quantity").value;
    let location = document.getElementById("hospitalLocation").value;
    let contact = document.getElementById("contact").value;
    let description = document.getElementById("description").value;

    if (
        !patient ||
        !hospital ||
        !blood ||
        !quantity ||
        !location ||
        !contact
    ) {
        alert("Please fill all required details");
        return;
    }

    let request = {
        id: Date.now(),
        patient: patient,
        hospital: hospital,
        blood: blood,
        quantity: quantity,
        location: location,
        contact: contact,
        description: description,
        status: "Active"
    };

    requests.push(request);

    alert("Emergency request created!");

    displayRequests();
}


// Display requests
function displayRequests() {

    let list = document.getElementById("requestList");

    list.innerHTML = "<h2>Active Emergency Requests</h2>";

    requests.forEach(function(request) {

        list.innerHTML += `
            <div class="card">
                <b>Patient:</b> ${request.patient}<br>
                <b>Hospital:</b> ${request.hospital}<br>
                <b>Blood Group:</b> ${request.blood}<br>
                <b>Quantity:</b> ${request.quantity} units<br>
                <b>Location:</b> ${request.location}<br>
                <b>Contact:</b> ${request.contact}<br>
                <b>Status:</b> ${request.status}
            </div>
        `;
    });
}