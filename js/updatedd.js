
document.addEventListener("DOMContentLoaded", function () {

    const searchInput = document.getElementById("searchBulbId");
    const findButton = document.getElementById("findBulbBtn");
    const formContainer = document.getElementById("updateFormContainer");
    const form = document.getElementById("updateBulbForm");

    const searchMessage = document.getElementById("searchMessage");
    const updateMessage = document.getElementById("updateMessage");

    let currentBulbId = null;

    // Load bulb information into form
    function loadBulb(bulb) {

        document.getElementById("bulbId").value = bulb.id;
        document.getElementById("bulbName").value = bulb.name;
        document.getElementById("bulbColor").value = bulb.color;
        document.getElementById("bulbRating").value = bulb.rating;
        document.getElementById("bulbCompany").value = bulb.company;
        document.getElementById("bulbPrice").value = bulb.price;
        document.getElementById("bulbWattage").value = bulb.wattage;
        document.getElementById("bulbType").value = bulb.type;

        currentBulbId = bulb.id;

        formContainer.classList.add("show");

        searchMessage.textContent = "Bulb found successfully!";
        searchMessage.className = "search-message success";
    }

    // Find bulb
    function findBulb() {

        const id = searchInput.value.trim();

        if (!id) {
            searchMessage.textContent = "Please enter a Bulb ID.";
            searchMessage.className = "search-message error";
            formContainer.classList.remove("show");
            return;
        }

        const bulb = getBulbById(id);

        if (!bulb) {
            searchMessage.textContent = "Bulb not found. Please check the ID.";
            searchMessage.className = "search-message error";
            formContainer.classList.remove("show");
            currentBulbId = null;
            return;
        }

        loadBulb(bulb);
    }

    findButton.addEventListener("click", findBulb);

    searchInput.addEventListener("keydown", function (event) {
        if (event.key === "Enter") {
            findBulb();
        }
    });

    // Update bulb
    form.addEventListener("submit", function (event) {

        event.preventDefault();

        if (!currentBulbId) {
            return;
        }

        const updatedBulb = {
            id: currentBulbId,
            name: document.getElementById("bulbName").value.trim(),
            color: document.getElementById("bulbColor").value,
            rating: Number(document.getElementById("bulbRating").value),
            company: document.getElementById("bulbCompany").value.trim(),
            price: Number(document.getElementById("bulbPrice").value),
            wattage: Number(document.getElementById("bulbWattage").value),
            type: document.getElementById("bulbType").value
        };

        if (
            !updatedBulb.name ||
            !updatedBulb.color ||
            !updatedBulb.company ||
            !updatedBulb.type ||
            updatedBulb.rating < 1 ||
            updatedBulb.rating > 5 ||
            updatedBulb.price <= 0 ||
            updatedBulb.wattage <= 0
        ) {
            updateMessage.textContent = "Please enter valid bulb information.";
            updateMessage.className = "update-message error";
            return;
        }

        updateBulb(currentBulbId, updatedBulb);

        updateMessage.textContent = "Bulb updated successfully!";
        updateMessage.className = "update-message success";

        setTimeout(function () {
            window.location.href = "index.html";
        }, 1200);

    });

    // Automatically load bulb when opened from Dashboard
    const params = new URLSearchParams(window.location.search);
    const bulbId = params.get("id");

    if (bulbId) {
        searchInput.value = bulbId;
        findBulb();
    }

});
