// Here I'm tying the calculation selection buttons to constants by using their IDs to select them. I'm doing this so I don't have to get the element every time
// that I want to manipulate it.
const massButton = document.getElementById("mass-button");
const gravityButton = document.getElementById("gravity-button");
const radiusButton = document.getElementById("radius-button");
const GRAVITATIONAL_CONSTANT = 0.0000000000667430;
// Jump to the end of this file to see the action listeners tied to these radio buttons.

// If the user selected the mass radio button, this function will run. Basically, what this function does is it calls on the empty div elements created in the calculator
// page and then fills their internal HTML using innerHTML. Since we're calculating for a mass, all fields minus the second mass will appear.
function calculationInputsMass() {
    // The mass1 input field is revealed, now that its div element has been filled with it.
    document.getElementById("mass1").innerHTML = "<label for='mass1-input'>Mass 1 (in kg): </label> <input type='number' id='mass1-input'>";
    // the mass2 input field is removed, now that its div element is set to being empty literally.
    document.getElementById("mass2").innerHTML = "";
    // The gravity field is revealed in the same way as the mass1 field.
    document.getElementById("gravity").innerHTML = "<label for='gravity-input'>The gravitational force between the two ojects (in Newtons): </label> <input type='number' id='gravity-input'>";
    // Same goes with the radius field.
    document.getElementById("radius").innerHTML = "<label for='radius-input'>Distance between objects (in meters): </label> <input type='number' id='radius-input'>";
    // Now this is inpurtant, here I am slightly changing the button depending on what the user calculates. Specifically, I'm changing the function that fires on click, and the
    // id tied to the button.
    document.getElementById("button-reveal").innerHTML = "<button id='calculate-mass2' onclick='calculateMass()'>Calculate!</button>";
}

// This function works in the same way as the one above. The difference in this case, is that the gravity field is now empty, and the button is changed.
function calculationInputsGravity() {
    document.getElementById("mass1").innerHTML = "<label for='mass1-input'>Mass 1 (in kg): </label> <input type='number' id='mass1-input'>";
    document.getElementById("mass2").innerHTML = "<label for='mass2-input'>Mass 2 (in kg): </label> <input type='number' id='mass2-input'>";
    document.getElementById("gravity").innerHTML = "";
    document.getElementById("radius").innerHTML = "<label for='radius-input'>Distance between objects (in meters): </label> <input type='number' id='radius-input'>";
    document.getElementById("button-reveal").innerHTML = "<button id='calculate-gravity' onclick='calculateGravity()'>Calculate!</button>";
}

// This function also works the exact same way with the button changing and the radius field missing this time.
function calculationInputsRadius() {
    document.getElementById("mass1").innerHTML = "<label for='mass1-input'>Mass 1 (in kg): </label> <input type='number' id='mass1-input'>";
    document.getElementById("mass2").innerHTML = "<label for='mass2-input'>Mass 2 (in kg): </label> <input type='number' id='mass2-input'>";
    document.getElementById("gravity").innerHTML = "<label for='gravity-input'>The gravitational force between the two ojects (in Newtons): </label> <input type='number' id='gravity-input'>";
    document.getElementById("radius").innerHTML = "";
    document.getElementById("button-reveal").innerHTML = "<button id='calculate-radius' onclick='calculateRadius()'>Calculate!</button>";
}

// Now this is the function that'll fire if the user clicks the calculate button while choosing to calculate for mass.
// The way this function works, is by first saving the user's input in variables. Then the inputs are parsed into numbers using the Number() function.
// If the user's input can't be parsed into a number, it'll become NaN, which will be caught by the if statement checking for NaN. If any of the inputs are NaN, then the
// fields are going to clear and an error's going to dsplay saying one of the inputs is NaN. If the input isn't NaN, the program will then proceed to check if it is a
// a positive number. If it is, the calculation's going to proceed like normal for the chosen calculated unknown. If it isn't, the code will clear the input field, and tell
// the user that Newtonian Gravitation doesn't work with negative numbers.
function calculateMass() {
    const mass1Input = document.getElementById("mass1-input");
    const radiusInput = document.getElementById("radius-input");
    const gravityInput = document.getElementById("gravity-input");
    const finalResult = document.getElementById("final-result");
    let mass2 = 0;
    let mass1 = "";
    let radius = "";
    let gravity = "";
    mass1 = Number(mass1Input.value);
    radius = Number(radiusInput.value);
    gravity = Number(gravityInput.value);

    if (!(Number.isNaN(mass1) || Number.isNaN(radius) || Number.isNaN(gravity))) {
        if (!(mass1 <= 0 || radius <= 0 || gravity <= 0)) {
            mass2 = gravity / GRAVITATIONAL_CONSTANT * (radius * radius) / mass1;
            finalResult.textContent = "The mass of the second object in the described interaction is: " + mass2 + " kg.";
        }

        else {
            mass1Input.value = "";
            radiusInput.value = "";
            gravityInput.value = "";
            finalResult.textContent = "One or more of your inputs are not positive numbers or one or more of the input fields are empty, Newtonian Gravitation calculations must utilize only positive values. Please try again.";
        }
    }

    else {
        mass1Input.value = "";
        radiusInput.value = "";
        gravityInput.value = "";
        finalResult.textContent = "One or more of your inputs are not a number, please only input numbers.";
    }
}

// This function works in the same filtering way as the function above, but the gravitation formula is switched around to actually calculate for gravity.
function calculateGravity() {
    const mass1Input = document.getElementById("mass1-input");
    const mass2Input = document.getElementById("mass2-input");
    const radiusInput = document.getElementById("radius-input");
    const finalResult = document.getElementById("final-result");
    let mass2 = Number(mass2Input.value);
    let mass1 = Number(mass1Input.value);
    let radius = Number(radiusInput.value);
    let gravity = 0;

    if (!(Number.isNaN(mass1) || Number.isNaN(radius) || Number.isNaN(mass2))) {
        if (!(mass1 <= 0 || mass2 <= 0 || radius <= 0)) {
            gravity = GRAVITATIONAL_CONSTANT * mass1 * mass2 / (radius * radius);
            finalResult.textContent = "The force of gravity between these two objects is: " + gravity + " N.";
        }

        else {
            mass1Input.value = "";
            radiusInput.value = "";
            mass2Input.value = "";
            finalResult.textContent = "One or more of your inputs are not positive numbers or one or more of the input fields are empty, Newtonian Gravitation calculations must utilize only positive values. Please try again.";
        }
    }

    else {
        mass1Input.value = "";
        radiusInput.value = "";
        mass2Input.value = "";
        finalResult.textContent = "One or more of your inputs are not a number, please only input numbers.";
    }
}

// This function works in the same filtering way as the function above, but the gravitation formula is switched around to actually calculate for the distance between
// the two objects.
function calculateRadius() {
    const mass1Input = document.getElementById("mass1-input");
    const mass2Input = document.getElementById("mass2-input");
    const gravityInput = document.getElementById("gravity-input");
    const finalResult = document.getElementById("final-result");
    let mass2 = Number(mass2Input.value);
    let mass1 = Number(mass1Input.value);
    let gravity = Number(gravityInput.value);
    let radius = 0;

    if (!(Number.isNaN(mass1) || Number.isNaN(mass2) || Number.isNaN(gravity))) {
        if (!(mass1 <= 0 || mass2 <= 0 || gravity <= 0)) {
            radius = Math.sqrt(GRAVITATIONAL_CONSTANT * mass1 * mass2 / gravity);
            finalResult.textContent = "The distance between the two objects is: " + radius + " m.";
        }

        else {
            mass1Input.value = "";
            gravityInput.value = "";
            mass2Input.value = "";
            finalResult.textContent = "One or more of your inputs are not positive numbers or one or more of the input fields are empty, Newtonian Gravitation calculations must utilize only positive values. Please try again.";
        }
    }

    else {
        mass1Input.value = "";
        gravityInput.value = "";
        mass2Input.value = "";
        finalResult.textContent = "One or more of your inputs are not a number, please only input numbers.";
    }
}

// If the user checks any of the radio buttons, this function will run, checking which radio buttons are checked using .checked
// and then run the respective function to change the inputs for the calculation of that variable.
function decisionCheck() {
    if (massButton.checked) {
        calculationInputsMass();

    }

    else if (gravityButton.checked) {
        calculationInputsGravity();
    }

    else if (radiusButton.checked) {
        calculationInputsRadius();
    }
}

// This function will be used in the practice page to check the answers of the multiple choice questions. The way that it works,
// is that for every radio button group, the function uses if and else statements to check if the correct answer is selected.
// If the correct answer is selected, 1 will be added to a counter that counts the number of correct answers. The answer element
// at the end of the question will say if the user was correct or incorrect, and then explain the correct answer either way.
function checkAnswers() {
    // Here I'm declaring my constants which connect back to the feedback elements in the HTML, and then also declaring and initializing
    // the counter variable to count how many the user got right out of the 10.
    const answer1 = document.getElementById("answer1");
    const answer2 = document.getElementById("answer2");
    const answer3 = document.getElementById("answer3");
    const answer4 = document.getElementById("answer4");
    const answer5 = document.getElementById("answer5");
    const answer6 = document.getElementById("answer6");
    const answer7 = document.getElementById("answer7");
    const answer8 = document.getElementById("answer8");
    const answer9 = document.getElementById("answer9");
    const answer10 = document.getElementById("answer10");
    let correctCounter = 0;

    // Each if-else black is tied to one question. This is checking the user chose the right answer for question 1.
    if (document.getElementById("question1C").checked) {
        correctCounter++;
        answer1.innerHTML = "Correct! If you double the masses of BOTH objects, you are quadrupling the numerator. If you double the distance between the objects, you're quadrupling the denominator as well because r is squared. The fours cancel out and therefore F<sub>g</sub> remains unchanged.";
        answer1.style.color = "green";
    }

    else {
        answer1.innerHTML = "Incorrect! If you double the masses of BOTH objects, you are quadrupling the numerator. If you double the distance between the objects, you're quadrupling the denominator as well because r is squared. The fours cancel out and therefore F<sub>g</sub> remains unchanged.";
        answer1.style.color = "red";
    }

    // This one checks the correct answer for question 2.
    if (document.getElementById("question2B").checked) {
        correctCounter++;
        answer2.textContent = "Correct! Doubling the distance between the two objects means you have to divide the original force by 4. Therefore the resulting force is 80/4 = 20 N.";
        answer2.style.color = "green";
    }

    else {
        answer2.textContent = "Incorrect! Doubling the distance between the two objects means you have to divide the original force by 4. Therefore the resulting force is 80/4 = 20 N.";
        answer2.style.color = "red";
    }

    // Checks if the correct answer was selected for question 3.
    if (document.getElementById("question3A").checked) {
        correctCounter++;
        answer3.innerHTML = "Correct! Multiplying M by 3 and m by 2, means your numerator was multiplied by 6. Multiplying r times 3, means that the denominator has been multiplied by 9 because you have to square r. Therefore the force of gravity = 2/3 F<sub>g</sub>.";
        answer3.style.color = "green";
    }

    else {
        answer3.innerHTML = "Incorrect! Multiplying M by 3 and m by 2, means your numerator was multiplied by 6. Multiplying r times 3, means that the denominator has been multiplied by 9 because you have to square r. Therefore the force of gravity = 2/3 F<sub>g</sub>.";
        answer3.style.color = "red";
    }

    // Checks if the correct answer for question 4 was clicked.
    if (document.getElementById("question4B").checked) {
        correctCounter++;
        answer4.textContent = "Correct! Gravitational force is always attractive between 2 ordinary masses no matter how small they are.";
        answer4.style.color = "green";
    }

    else {
        answer4.textContent = "Incorrect! Gravitational force is always attractive between 2 ordinary masses no matter how small they are.";
        answer4.style.color = "red";
    }

    // Checks if the user got question 5 correct.
    if (document.getElementById("question5A").checked) {
        correctCounter++;
        answer5.innerHTML = "Correct! G(800)(500)/(4)<sup>2</sup> = 1.67 * 10<sup>-6</sup> N.";
        answer5.style.color = "green";
    }

    else {
        answer5.innerHTML = "Incorrect! G(800)(500)/(4)<sup>2</sup> = 1.67 * 10<sup>-6</sup> N.";
        answer5.style.color = "red";
    }

    // Checks if the user got question 6 correct.
    if (document.getElementById("question6C").checked) {
        correctCounter++;
        answer6.textContent = "Correct! Newton's Third Law states that if an object exerts a force on another, the other object will exert the same force in the opposite direction. Therefore object B exerts 25 N of gravitational force in the opposite direction.";
        answer6.style.color = "green";
    }

    else {
        answer6.textContent = "Incorrect! Newton's Third Law states that if an object exerts a force on another, the other object will exert the same force in the opposite direction. Therefore object B exerts 25 N of gravitational force in the opposite direction.";
        answer6.style.color = "red";
    }

    // Checks if the user got question 7 correct.
    if (document.getElementById("question7B").checked) {
        correctCounter++;
        answer7.innerHTML = "Correct! Increasing one of the masses by a factor of 4 and reducing the other mass to 1/4 of its original value, will keep their product unchanged meaning the force of gravity remains F<sub>g</sub>."
        answer7.style.color = "green";
    }

    else {
        answer7.innerHTML = "Incorrect! Increasing one of the masses by a factor of 4 and reducing the other mass to 1/4 of its original value, will keep their product unchanged meaning the force of gravity remains F<sub>g</sub>."
        answer7.style.color = "red";
    }

    // Checks if user got question 8 correct.
    if (document.getElementById("question8B").checked) {
        correctCounter++;
        answer8.textContent = "Correct! G is the universal constant of proportionality behind Newtonian gravitation."
        answer8.style.color = "green";
    }

    else {
        answer8.textContent = "Incorrect! G is the universal constant of proportionality behind Newtonian gravitation."
        answer8.style.color = "red";
    }

    // Checks if user got question 9 correct.
    if (document.getElementById("question9C").checked) {
        correctCounter++;
        answer9.textContent = "Correct! For both pairs, the product of the masses are equal to 24 kg and the distance between the objects of both pairs are equal, that means that the force of gravity between both objects will be equivalent."
        answer9.style.color = "green";
    }

    else {
        answer9.textContent = "Incorrect! For both pairs, the product of the masses are equal to 24 kg and the distance between the objects of both pairs are equal, that means that the force of gravity between both objects will be equivalent."
        answer9.style.color = "red";
    }

    // Checks if user got question 10 correct.
    if (document.getElementById("question10B").checked) {
        correctCounter++;
        answer10.innerHTML = "Correct! First, the gravitation equation has to be rearranged to solve for r. This gives us the square root of G(10)(4)/6.674 * 10<sup>-10</sup> = 2 m."
        answer10.style.color = "green";
    }

    else {
        answer10.innerHTML = "Incorrect! First, the gravitation equation has to be rearranged to solve for r. This gives us the square root of G(10)(4)/6.674 * 10<sup>-10</sup> = 2 m."
        answer10.style.color = "red";
    }

    // Here, the program will display the amount of questions the user got right out of the 10 by filling up
    // an empty p element hidden inside question 10.
    document.getElementById("final-result").textContent = "You got " + correctCounter + " out of 10 questions right! You can check which questions you got right and which ones you got wrong, as well as get some feedback on each question above.";
}

// These are the radio button action listeners that check to see if any of the radio selector buttons were changed. If they were, the decision check function would run.
// These are directly connected to the radio button elements.
    massButton.addEventListener("change", decisionCheck);
    gravityButton.addEventListener("change", decisionCheck);
    radiusButton.addEventListener("change", decisionCheck);