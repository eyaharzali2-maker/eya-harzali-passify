// ================================
// 1. SELECT HTML ELEMENTS
// ================================

const passwordInput = document.getElementById("password");

const lengthInput = document.getElementById("length");
const lengthValue = document.getElementById("lengthValue");

const uppercaseCheckbox = document.getElementById("uppercase");
const lowercaseCheckbox = document.getElementById("lowercase");
const numbersCheckbox = document.getElementById("numbers");
const symbolsCheckbox = document.getElementById("symbols");

const generateBtn = document.getElementById("generateBtn");
const copyBtn = document.getElementById("copyBtn");
const togglePasswordBtn = document.getElementById("togglePassword");

const strengthText = document.getElementById("strengthText");
const strengthFill = document.getElementById("strengthFill");

const errorMessage = document.getElementById("errorMessage");
const copyMessage = document.getElementById("copyMessage");


// ================================
// 2. CHARACTER SETS
// ================================

const characters = {
    uppercase: "ABCDEFGHIJKLMNOPQRSTUVWXYZ",
    lowercase: "abcdefghijklmnopqrstuvwxyz",
    numbers: "0123456789",
    symbols: "!@#$%^&*()_+-=[]{}?"
};


// ================================
// 3. RANDOM NUMBER FUNCTION
// ================================

function randomIndex(max) {

    const array = new Uint32Array(1);

    window.crypto.getRandomValues(array);

    return array[0] % max;
}


// ================================
// 4. SHUFFLE PASSWORD
// ================================

function shufflePassword(passwordArray) {

    for (let i = passwordArray.length - 1; i > 0; i--) {

        const j = randomIndex(i + 1);

        [passwordArray[i], passwordArray[j]] =
        [passwordArray[j], passwordArray[i]];

    }

    return passwordArray.join("");
}


// ================================
// 5. GENERATE PASSWORD
// ================================

function generatePassword() {

    const length = Number(lengthInput.value);

    let availableCharacters = "";

    let selectedSets = [];

    errorMessage.textContent = "";
    copyMessage.textContent = "";

    // Check uppercase

    if (uppercaseCheckbox.checked) {

        availableCharacters += characters.uppercase;

        selectedSets.push(characters.uppercase);

    }

    // Check lowercase

    if (lowercaseCheckbox.checked) {

        availableCharacters += characters.lowercase;

        selectedSets.push(characters.lowercase);

    }

    // Check numbers

    if (numbersCheckbox.checked) {

        availableCharacters += characters.numbers;

        selectedSets.push(characters.numbers);

    }

    // Check symbols

    if (symbolsCheckbox.checked) {

        availableCharacters += characters.symbols;

        selectedSets.push(characters.symbols);

    }

    // Validate options

    if (selectedSets.length === 0) {

        errorMessage.textContent =
        "Please select at least one character type!";

        passwordInput.value = "";

        updateStrength(0);

        return;
    }

    // Generate at least one character from each selected set

    let passwordArray = [];

    for (let set of selectedSets) {

        passwordArray.push(
            set[randomIndex(set.length)]
        );

    }

    // Fill the remaining password characters

    while (passwordArray.length < length) {

        const randomPosition =
        randomIndex(availableCharacters.length);

        passwordArray.push(
            availableCharacters[randomPosition]
        );

    }

    // Shuffle characters

    const finalPassword = shufflePassword(passwordArray);

    // Display password

    passwordInput.value = finalPassword;

    // Update strength

    updateStrength(selectedSets.length);

    // Add animation

    const passwordBox = document.querySelector(".password-box");

    passwordBox.classList.remove("generated");

    void passwordBox.offsetWidth;

    passwordBox.classList.add("generated");

}


// ================================
// 6. PASSWORD STRENGTH
// ================================

function updateStrength(selectedCount) {

    const length = Number(lengthInput.value);

    if (!passwordInput.value || selectedCount === 0) {

        strengthText.textContent = "Not generated";

        strengthFill.style.width = "0%";

        strengthFill.style.background = "#777087";

        return;
    }

    let score = 0;

    // Length points

    if (length >= 8) score++;

    if (length >= 12) score++;

    if (length >= 16) score++;

    // Character variety points

    if (selectedCount >= 2) score++;

    if (selectedCount >= 3) score++;

    if (selectedCount === 4) score++;

    if (score <= 2) {

        strengthText.textContent = "Weak";

        strengthFill.style.width = "30%";

        strengthFill.style.background = "#ff5555";

    }

    else if (score <= 4) {

        strengthText.textContent = "Medium";

        strengthFill.style.width = "65%";

        strengthFill.style.background = "#ffbd4a";

    }

    else {

        strengthText.textContent = "Strong";

        strengthFill.style.width = "100%";

        strengthFill.style.background = "#42e6a4";

    }

}


// ================================
// 7. COPY PASSWORD
// ================================

async function copyPassword() {

    const password = passwordInput.value;

    if (password === "") {

        copyMessage.textContent =
        "Generate a password first!";

        return;
    }

    try {

        await navigator.clipboard.writeText(password);

        copyMessage.textContent =
        "✓ Password copied successfully!";

    }

    catch (error) {

        copyMessage.textContent =
        "Copy failed. Please try again.";

    }

}


// ================================
// 8. SHOW / HIDE PASSWORD
// ================================

function togglePassword() {

    if (passwordInput.type === "password") {

        passwordInput.type = "text";

        togglePasswordBtn.textContent = "🙈";

        togglePasswordBtn.title = "Hide password";

    }

    else {

        passwordInput.type = "password";

        togglePasswordBtn.textContent = "👁️";

        togglePasswordBtn.title = "Show password";

    }

}


// ================================
// 9. UPDATE LENGTH
// ================================

lengthInput.addEventListener("input", function() {

    lengthValue.textContent = lengthInput.value;

    if (passwordInput.value !== "") {

        generatePassword();

    }

});


// ================================
// 10. BUTTON EVENTS
// ================================

generateBtn.addEventListener("click", generatePassword);

copyBtn.addEventListener("click", copyPassword);

togglePasswordBtn.addEventListener("click", togglePassword);


// ================================
// 11. OPTION EVENTS
// ================================

const checkboxes = [
    uppercaseCheckbox,
    lowercaseCheckbox,
    numbersCheckbox,
    symbolsCheckbox
];

checkboxes.forEach(function(checkbox) {

    checkbox.addEventListener("change", function() {

        if (passwordInput.value !== "") {

            generatePassword();

        }

    });

});


// ================================
// 12. INITIAL PASSWORD
// ================================

generatePassword();