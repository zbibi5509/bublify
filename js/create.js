
document.addEventListener("DOMContentLoaded", function () {

    const form = document.getElementById("createBulbForm");
    const idInput = document.getElementById("bulbId");
    const message = document.getElementById("formMessage");

    form.addEventListener("submit", function (event) {

        event.preventDefault();

        // Get values from form
        const id = idInput.value.trim();
        const name = document.getElementById("bulbName").value.trim();
        const color = document.getElementById("bulbColor").value.trim();
        const rating = Number(document.getElementById("bulbRating").value);
        const company = document.getElementById("bulbCompany").value.trim();
        const price = Number(document.getElementById("bulbPrice").value);
        const wattage = Number(document.getElementById("bulbWattage").value);
        const type = document.getElementById("bulbType").value;

        // Check empty fields
        if (!id || !name || !color || !company || !type) {
            message.textContent = "Please fill all fields.";
            message.className = "message error-message";
            return;
        }

        // Check duplicate ID
        const bulbs = getBulbs();

        const existingBulb = bulbs.find(
            bulb => String(bulb.id).toLowerCase() === id.toLowerCase()
        );

        if (existingBulb) {
            message.textContent = "This Bulb ID already exists. Please enter another ID.";
            message.className = "message error-message";
            return;
        }

        // Validate rating, price and wattage
        if (
            !Number.isInteger(rating) ||
            rating < 1 ||
            rating > 5 ||
            !Number.isFinite(price) ||
            price <= 0 ||
            !Number.isFinite(wattage) ||
            wattage <= 0
        ) {
            message.textContent = "Please enter valid rating, price and wattage.";
            message.className = "message error-message";
            return;
        }

        // Create bulb object
        const bulb = {
            id: id,
            name: name,
            color: color,
            rating: rating,
            company: company,
            price: price,
            wattage: wattage,
            type: type
        };

        // Save bulb in LocalStorage
        addBulb(bulb);

        message.textContent = "Bulb added successfully!";
        message.className = "message success-message";

        form.reset();

        // Redirect to dashboard
        setTimeout(function () {
            window.location.href = "index.html";
        }, 1200);

    });

});
