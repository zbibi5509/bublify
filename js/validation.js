
function validateBulbName(name) {

    if (name.trim() === "") {
        return "Bulb name is required.";
    }

    return "";
}


function validateBulbCompany(company) {

    if (company.trim() === "") {
        return "Company name is required.";
    }

    return "";
}


function validateBulbPrice(price) {

    if (price === "" || Number(price) <= 0 || !Number.isFinite(Number(price))) {
        return "Enter a valid price greater than zero.";
    }

    return "";
}


function validateBulbWattage(wattage) {

    if (wattage === "" || Number(wattage) <= 0 || !Number.isFinite(Number(wattage))) {
        return "Enter a valid wattage greater than zero.";
    }

    return "";
}


function validateBulbRating(rating) {

    const value = Number(rating);

    if (rating === "" || !Number.isInteger(value) || value < 1 || value > 5) {
        return "Rating must be between 1 and 5.";
    }

    return "";
}


function validateBulbColor(color) {

    if (color.trim() === "") {
        return "Please select a bulb color.";
    }

    return "";
}


function validateBulbType(type) {

    if (type.trim() === "") {
        return "Please select a bulb type.";
    }

    return "";
}
