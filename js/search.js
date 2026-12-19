
document.addEventListener("DOMContentLoaded", function () {

    const searchInput = document.getElementById("searchInput");
    const typeFilter = document.getElementById("typeFilter");

    if (!searchInput || !typeFilter) {
        return;
    }

    function searchBulbs() {

        const searchValue = searchInput.value.toLowerCase().trim();
        const selectedType = typeFilter.value;

        const bulbs = getBulbs();

        const filteredBulbs = bulbs.filter(function (bulb) {

            const matchesSearch =
                bulb.name.toLowerCase().includes(searchValue) ||
                bulb.id.toLowerCase().includes(searchValue);

            const matchesType =
                selectedType === "" || bulb.type === selectedType;

            return matchesSearch && matchesType;
        });

        renderBulbs(filteredBulbs);
    }

    searchInput.addEventListener("input", searchBulbs);
    typeFilter.addEventListener("change", searchBulbs);

});
