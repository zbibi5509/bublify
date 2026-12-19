
document.addEventListener("DOMContentLoaded", function () {

    const searchInput = document.getElementById("searchBulbId");
    const findButton = document.getElementById("findBulbBtn");
    const detailsSection = document.getElementById("deleteDetails");
    const searchMessage = document.getElementById("searchMessage");
    const deleteMessage = document.getElementById("deleteMessage");
    const deleteButton = document.getElementById("confirmDeleteBtn");

    let currentBulbId = null;

    function showMessage(element, message, type) {
        element.textContent = message;
        element.className = "message " + type;
    }

    function findBulb() {

        const id = searchInput.value.trim();

        detailsSection.hidden = true;
        currentBulbId = null;
        searchMessage.textContent = "";
        deleteMessage.textContent = "";

        if (!id) {
            showMessage(searchMessage, "Please enter a Bulb ID.", "error-message");
            return;
        }

        const bulb = getBulbById(id);

        if (!bulb) {
            showMessage(searchMessage, "No bulb found with this ID.", "error-message");
            return;
        }

        currentBulbId = bulb.id;

        document.getElementById("detailId").textContent = bulb.id;
        document.getElementById("detailName").textContent = bulb.name;
        document.getElementById("detailColor").textContent = bulb.color;
        document.getElementById("detailRating").textContent = bulb.rating + " / 5";
        document.getElementById("detailCompany").textContent = bulb.company;
        document.getElementById("detailPrice").textContent = "Rs. " + bulb.price;
        document.getElementById("detailWattage").textContent = bulb.wattage + " W";
        document.getElementById("detailType").textContent = bulb.type;

        detailsSection.hidden = false;

        showMessage(searchMessage, "Bulb found successfully!", "success-message");

        if (window.lucide) {
            lucide.createIcons();
        }
    }

    findButton.addEventListener("click", findBulb);

    searchInput.addEventListener("keydown", function (event) {
        if (event.key === "Enter") {
            findBulb();
        }
    });

    deleteButton.addEventListener("click", function () {

        if (currentBulbId === null) {
            showMessage(deleteMessage, "Please find a bulb first.", "error-message");
            return;
        }

        const confirmation = confirm("Are you sure you want to delete this bulb?");

        if (!confirmation) return;

        deleteBulb(currentBulbId);

        if (getBulbById(currentBulbId)) {
            showMessage(deleteMessage, "Unable to delete bulb.", "error-message");
            return;
        }

        showMessage(deleteMessage, "Bulb deleted successfully!", "success-message");

        detailsSection.hidden = true;
        currentBulbId = null;

        setTimeout(function () {
            window.location.href = "index.html";
        }, 1200);

    });

    // Automatically load selected bulb from dashboard
    const urlParams = new URLSearchParams(window.location.search);
    const bulbId = urlParams.get("id");

    if (bulbId) {
        searchInput.value = bulbId;
        findBulb();
    }

});
