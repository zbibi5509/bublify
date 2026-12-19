
function getBulbs() {
    return JSON.parse(localStorage.getItem("bulbifyBulbs")) || [];
}

function saveBulbs(bulbs) {
    localStorage.setItem("bulbifyBulbs", JSON.stringify(bulbs));
}

// Generate unique ID
function generateBulbId() {
    return "BLB-" + Date.now() + "-" +
        Math.floor(Math.random() * 1000);
}

// Add bulb
function addBulb(bulb) {
    const bulbs = getBulbs();
    bulbs.push(bulb);
    saveBulbs(bulbs);
}

// Find bulb
function getBulbById(id) {
    const bulbs = getBulbs();

    return bulbs.find(
        bulb => String(bulb.id) === String(id)
    );
}

// Update bulb
function updateBulb(id, updatedBulb) {
    const bulbs = getBulbs();

    const updatedBulbs = bulbs.map(bulb =>
        String(bulb.id) === String(id) ? updatedBulb : bulb
    );

    saveBulbs(updatedBulbs);
}

// Delete bulb
function deleteBulb(id) {
    const bulbs = getBulbs();

    const updatedBulbs = bulbs.filter(
        bulb => String(bulb.id) !== String(id)
    );

    saveBulbs(updatedBulbs);
}
