
const sport = document.getElementById("sport");
const facility = document.getElementById("facility");
const bookingDate = document.getElementById("bookingDate");
const timeSlot = document.getElementById("timeSlot");
const duration = document.getElementById("duration");

const summarySport = document.getElementById("summarySport");
const summaryFacility = document.getElementById("summaryFacility");
const summaryDate = document.getElementById("summaryDate");
const summaryTime = document.getElementById("summaryTime");
const summaryDuration = document.getElementById("summaryDuration");
const totalAmount = document.getElementById("totalAmount");

// Demo facilities and prices
// These will later come from the MySQL database.

const facilities = {
    futsal: [
        { name: "ABC Futsal Arena", price: 2000 },
        { name: "Champions Futsal", price: 1800 },
        { name: "Goal Zone Futsal", price: 2200 }
    ],

    basketball: [
        { name: "City Basketball Court", price: 1500 },
        { name: "Hoops Arena", price: 1800 }
    ],

    tennis: [
        { name: "Elite Tennis Court", price: 1200 },
        { name: "Grand Tennis Arena", price: 1500 }
    ],

    badminton: [
        { name: "Smash Badminton Court", price: 800 },
        { name: "Victory Badminton Hall", price: 1000 }
    ],

    "table-tennis": [
        { name: "Spin Table Tennis Center", price: 500 },
        { name: "Pro Table Tennis Arena", price: 600 }
    ],

    cricket: [
        { name: "National Cricket Ground", price: 3000 },
        { name: "Boundary Cricket Arena", price: 2500 }
    ]
};

// Set minimum booking date
const today = new Date();
const localToday = new Date(
    today.getTime() - today.getTimezoneOffset() * 60000
).toISOString().split("T")[0];

bookingDate.min = localToday;

// Load facilities according to selected sport
function loadFacilities() {
    const selectedSport = sport.value;

    facility.innerHTML = '<option value="">Choose a facility</option>';

    if (!selectedSport || !facilities[selectedSport]) {
        facility.disabled = true;
        updateSummary();
        return;
    }

    facilities[selectedSport].forEach(item => {
        const option = document.createElement("option");

        option.value = item.name;
        option.textContent =
            item.name + " - Rs. " + item.price.toLocaleString("en-IN") + "/hour";

        option.dataset.price = item.price;

        facility.appendChild(option);
    });

    facility.disabled = false;
    updateSummary();
}

// Update booking summary
function updateSummary() {
    const selectedSportName = sport.options[sport.selectedIndex]?.text || "";
    const selectedFacility = facility.options[facility.selectedIndex];

    const sportName = sport.value
        ? selectedSportName
        : "Not selected";

    const facilityName = facility.value || "Not selected";

    const price = selectedFacility?.dataset.price
        ? Number(selectedFacility.dataset.price)
        : 0;

    const selectedDate = bookingDate.value
        ? new Date(bookingDate.value + "T00:00:00").toLocaleDateString()
        : "Not selected";

    const selectedTime = timeSlot.value || "Not selected";
    const selectedDuration = Number(duration.value || 1);

    summarySport.textContent = sportName;
    summaryFacility.textContent = facilityName;
    summaryDate.textContent = selectedDate;
    summaryTime.textContent = selectedTime;

    summaryDuration.textContent =
        selectedDuration + (selectedDuration === 1 ? " Hour" : " Hours");

    totalAmount.textContent =
        "Rs. " + (price * selectedDuration).toLocaleString("en-IN");
}

// Event listeners
sport.addEventListener("change", function() {
    loadFacilities();
});

facility.addEventListener("change", updateSummary);
bookingDate.addEventListener("change", updateSummary);
timeSlot.addEventListener("change", updateSummary);
duration.addEventListener("change", updateSummary);

// Booking form submission
document.getElementById("bookingForm").addEventListener("submit", function(event) {
    event.preventDefault();

    if (!sport.value || !facility.value || !bookingDate.value || !timeSlot.value) {
        alert("Please complete all booking details.");
        return;
    }

    const selectedDate = new Date(bookingDate.value + "T00:00:00");

    if (selectedDate < new Date(new Date().setHours(0, 0, 0, 0))) {
        alert("Please select a valid booking date.");
        return;
    }

    const price = Number(
        facility.options[facility.selectedIndex].dataset.price
    );

    const bookingDetails = {
        customerName: document.getElementById("customerName").value.trim(),
        customerEmail: document.getElementById("customerEmail").value,
        customerPhone: document.getElementById("customerPhone").value,
        sport: sport.options[sport.selectedIndex].text,
        facility: facility.value,
        date: bookingDate.value,
        time: timeSlot.value,
        duration: Number(duration.value),
        total: price * Number(duration.value)
    };

    alert(
        "Booking details submitted successfully!\n\n" +
        "Sport: " + bookingDetails.sport +
        "\nFacility: " + bookingDetails.facility +
        "\nTotal: Rs. " + bookingDetails.total.toLocaleString("en-IN") +
        "\n\nPayment integration will be added later."
    );

    console.log("Booking Details:", bookingDetails);
});

updateSummary();
