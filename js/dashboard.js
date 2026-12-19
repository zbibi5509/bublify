
document.addEventListener("DOMContentLoaded", function () {

    const tableBody = document.getElementById("bulbTableBody");
    const emptyState = document.getElementById("emptyState");
    const searchInput = document.getElementById("searchInput");
    const typeFilter = document.getElementById("typeFilter");

    function displayStatistics(bulbs) {

        const totalBulbs = bulbs.length;

        const brands = [
            ...new Set(bulbs.map(bulb => bulb.company.toLowerCase()))
        ];

        const averageRating = totalBulbs
            ? bulbs.reduce((sum, bulb) => sum + Number(bulb.rating), 0) / totalBulbs
            : 0;

        const inventoryValue = bulbs.reduce(
            (sum, bulb) => sum + Number(bulb.price), 0
        );

        document.getElementById("totalBulbs").textContent = totalBulbs;
        document.getElementById("totalBrands").textContent = brands.length;
        document.getElementById("averageRating").textContent = averageRating.toFixed(1);
        document.getElementById("inventoryValue").textContent =
            "Rs. " + inventoryValue.toLocaleString("en-PK");
    }

    function displayBulbs() {

        const bulbs = getBulbs();
        const searchText = searchInput.value.toLowerCase();
        const selectedType = typeFilter.value;

        const filteredBulbs = bulbs.filter(bulb => {

            const matchesSearch =
                bulb.name.toLowerCase().includes(searchText) ||
                String(bulb.id).toLowerCase().includes(searchText);

            const matchesType =
                selectedType === "" || bulb.type === selectedType;

            return matchesSearch && matchesType;
        });

        tableBody.innerHTML = "";
        displayStatistics(bulbs);

        if (filteredBulbs.length === 0) {

            emptyState.style.display = "block";

            emptyState.querySelector("h3").textContent =
                bulbs.length ? "No Matching Bulbs" : "No Bulbs Found";

            emptyState.querySelector("p").textContent =
                bulbs.length
                ? "Try changing your search or filter."
                : "Add your first bulb to start managing inventory.";

            return;
        }

        emptyState.style.display = "none";

        filteredBulbs.forEach(bulb => {

            const row = document.createElement("tr");

            const cells = [
                bulb.id,
                bulb.name,
                bulb.color,
                "★ " + bulb.rating,
                bulb.company,
                "Rs. " + Number(bulb.price).toLocaleString("en-PK"),
                bulb.wattage + "W",
                bulb.type
            ];

            cells.forEach((value, index) => {

                const cell = document.createElement("td");

                if (index === 0) cell.className = "bulb-id";
                if (index === 3) cell.className = "rating";

                if (index === 7) {
                    const badge = document.createElement("span");
                    badge.className = "type-badge";
                    badge.textContent = value;
                    cell.appendChild(badge);
                } else {
                    cell.textContent = value;
                }

                row.appendChild(cell);
            });

            const actionCell = document.createElement("td");
            const actions = document.createElement("div");
            actions.className = "action-buttons";

            // Edit button
            const editButton = document.createElement("button");
            editButton.className = "action-btn edit";
            editButton.title = "Edit Bulb";
            editButton.innerHTML = '<i data-lucide="edit-3"></i>';

            editButton.addEventListener("click", function () {
                window.location.href =
                    "updatedd.html?id=" + encodeURIComponent(bulb.id);
            });

            // Delete button
            const deleteButton = document.createElement("button");
            deleteButton.className = "action-btn delete";
            deleteButton.title = "Delete Bulb";
            deleteButton.innerHTML = '<i data-lucide="trash-2"></i>';

            deleteButton.addEventListener("click", function () {
                window.location.href =
                    "delete.html?id=" + encodeURIComponent(bulb.id);
            });

            actions.appendChild(editButton);
            actions.appendChild(deleteButton);

            actionCell.appendChild(actions);
            row.appendChild(actionCell);

            tableBody.appendChild(row);
        });

        if (window.lucide) {
            lucide.createIcons();
        }
    }

    searchInput.addEventListener("input", displayBulbs);
    typeFilter.addEventListener("change", displayBulbs);

    displayBulbs();

});
