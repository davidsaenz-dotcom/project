const mass1Button = document.getElementById("mass1-button");
const mass2Button = document.getElementById("mass2-button");
const gravityButton = document.getElementById("gravity-button");
const radiusButton = document.getElementById("radius-button");
const calculateButton = document.getElementById("calculate");

function calculationInputsMass1() {
    document.getElementById("mass1").value = "";
    document.getElementById("mass2").value = "<label for='mass2-input'>Mass 2 (in grams): </label> <input type='text' id='mass2-input'>";
    document.getElementById("gravity").value = "<label for='gravity-input'>Distance between objects (in meters): </label> <input type='text' id='gravity-input'>"
    document.getElementById("radius").value = "<label for='radius-input'>Distance between objects (in meters): </label> <input type='text' id='radius-input'></input>";
}

function calculationInputsMass2() {
    document.getElementById("mass1").value = "<label for='mass1-input'>Mass 1 (in grams): </label> <input type='text' id='mass1-input'>";
    document.getElementById("mass2").value = "";
    document.getElementById("gravity").value = "<label for='gravity-input'>Distance between objects (in meters): </label> <input type='text' id='gravity-input'>"
    document.getElementById("radius").value = "<label for='radius-input'>Distance between objects (in meters): </label> <input type='text' id='radius-input'></input>";
}

function calculationInputsGravity() {
    document.getElementById("mass1").value = "<label for='mass1-input'>Mass 1 (in grams): </label> <input type='text' id='mass1-input'>";
    document.getElementById("mass2").value = "<label for='mass2-input'>Mass 2 (in grams): </label> <input type='text' id='mass2-input'>";
    document.getElementById("gravity").value = ""
    document.getElementById("radius").value = "<label for='radius-input'>Distance between objects (in meters): </label> <input type='text' id='radius-input'></input>";
}

function calculationInputsRadius() {
    document.getElementById("mass1").value = "<label for='mass1-input'>Mass 1 (in grams): </label> <input type='text' id='mass1-input'>";
    document.getElementById("mass2").value = "<label for='mass2-input'>Mass 2 (in grams): </label> <input type='text' id='mass2-input'>";
    document.getElementById("gravity").value = "<label for='gravity-input'>Distance between objects (in meters): </label> <input type='text' id='gravity-input'>"
    document.getElementById("radius").value = "";
}

if (mass1Button.isChecked) {
    calculationInputsMass1();
}

else if (mass2Button.isChecked) {
    calculationInputsMass2();

}

else if (gravityButton.isChecked) {
    calculationInputsGravity();
}

else if (radiusButton.isChecked) {
    calculationInputsRadius();
}