const mass1Button = document.getElementById("mass1-button");
const mass2Button = document.getElementById("mass2-button");
const gravityButton = document.getElementById("gravity-button");
const radiusButton = document.getElementById("radius-button");
const calculateButton = document.getElementById("calculate");

function calculationInputsMass1() {
    document.getElementById("mass1").innerHTML = "";
    document.getElementById("mass2").innerHTML = "<label for='mass2-input'>Mass 2 (in grams): </label> <input type='text' id='mass2-input'>";
    document.getElementById("gravity").innerHTML = "<label for='gravity-input'>The gravitational force between the two ojects (in Newtons): </label> <input type='text' id='gravity-input'>";
    document.getElementById("radius").innerHTML = "<label for='radius-input'>Distance between objects (in meters): </label> <input type='text' id='radius-input'>";
    document.getElementById("button-reveal").innerHTML = "<button id='calculate-mass1' onclick='calculateMass1()'>Calculate!</button>";
}

function calculationInputsMass2() {
    document.getElementById("mass1").innerHTML = "<label for='mass1-input'>Mass 1 (in grams): </label> <input type='text' id='mass1-input'>";
    document.getElementById("mass2").innerHTML = "";
    document.getElementById("gravity").innerHTML = "<label for='gravity-input'>The gravitational force between the two ojects (in Newtons): </label> <input type='text' id='gravity-input'>";
    document.getElementById("radius").innerHTML = "<label for='radius-input'>Distance between objects (in meters): </label> <input type='text' id='radius-input'>";
    document.getElementById("button-reveal").innerHTML = "<button id='calculate-mass2' onclick='calculateMass2()'>Calculate!</button>";
}

function calculationInputsGravity() {
    document.getElementById("mass1").innerHTML = "<label for='mass1-input'>Mass 1 (in grams): </label> <input type='text' id='mass1-input'>";
    document.getElementById("mass2").innerHTML = "<label for='mass2-input'>Mass 2 (in grams): </label> <input type='text' id='mass2-input'>";
    document.getElementById("gravity").innerHTML = "";
    document.getElementById("radius").innerHTML = "<label for='radius-input'>Distance between objects (in meters): </label> <input type='text' id='radius-input'>";
    document.getElementById("button-reveal").innerHTML = "<button id='calculate-gravity' onclick='calculateGravity()'>Calculate!</button>";
}

function calculationInputsRadius() {
    document.getElementById("mass1").innerHTML = "<label for='mass1-input'>Mass 1 (in grams): </label> <input type='text' id='mass1-input'>";
    document.getElementById("mass2").innerHTML = "<label for='mass2-input'>Mass 2 (in grams): </label> <input type='text' id='mass2-input'>";
    document.getElementById("gravity").innerHTML = "<label for='gravity-input'>The gravitational force between the two ojects (in Newtons): </label> <input type='text' id='gravity-input'>";
    document.getElementById("radius").innerHTML = "";
    document.getElementById("button-reveal").innerHTML = "<button id='calculate-radius' onclick='calculateRadius()'>Calculate!</button>";
}

function calculateMass1() {
    let mass2 = "";
    let radius = "";
    let gravity = "";

    while (typeof mass2 == String || typeof mass2 == String)
    mass2 = document.getElementById("mass2-input").value;
    radius = document.getElementById("mass2-input").value;
    gravity = document.getElementById("mass2-input").value;
}

function decisionCheck() {
    if (mass1Button.checked) {
        calculationInputsMass1();
    }

    else if (mass2Button.checked) {
        calculationInputsMass2();

    }

    else if (gravityButton.checked) {
        calculationInputsGravity();
    }

    else if (radiusButton.checked) {
        calculationInputsRadius();
    }
}

mass1Button.addEventListener("change", decisionCheck);
mass2Button.addEventListener("change", decisionCheck);
gravityButton.addEventListener("change", decisionCheck);
radiusButton.addEventListener("change", decisionCheck);