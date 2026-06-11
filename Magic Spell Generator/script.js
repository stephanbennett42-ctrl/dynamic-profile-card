// Selecting DOM elements
const generateButton = document.getElementById('generateButton');
const resetButton = document.getElementById('resetButton');
const spellArea = document.getElementById('spellArea');
const ingredientItems = document.querySelectorAll('#ingredientsList li');

// Helper function to generate a random hex color
function getRandomColor() {
    const letters = '0123456789ABCDEF';
    let color = '#';
    for (let i = 0; i < 6; i++) {
        color += letters[Math.floor(Math.random() * 16)];
    }
    return color;
}

// Function to handle the countdown and spell generation
function generateSpell() {
    // Disable the button during countdown to prevent overlapping clicks
    generateButton.disabled = true;
    
    let countdownValue = 3;
    spellArea.style.backgroundColor = 'transparent'; // Clear color during countdown
    spellArea.innerHTML = countdownValue;

    // Start countdown interval
    const countdownInterval = setInterval(() => {
        countdownValue--;

        if (countdownValue > 0) {
            spellArea.innerHTML = countdownValue;
        } else {
            // Stop the countdown timer
            clearInterval(countdownInterval);
            
            // Randomly select an ingredient
            const randomIndex = Math.floor(Math.random() * ingredientItems.length);
            const selectedIngredient = ingredientItems[randomIndex].textContent;
            
            // Display the spell and apply a random background color
            spellArea.innerHTML = ` ${selectedIngredient} Spell! `;
            spellArea.style.backgroundColor = getRandomColor();
            
            // Re-enable the button
            generateButton.disabled = false;
        }
    }, 1000); // Triggers every 1 second (1000ms)
}

// Function to reset the spell area to its default state
function resetSpellArea() {
    spellArea.innerHTML = '<p class="placeholder-text">Your spell will appear here...</p>';
    spellArea.style.backgroundColor = 'transparent';
    generateButton.disabled = false;
}

// Event Listeners
generateButton.addEventListener('click', generateSpell);
resetButton.addEventListener('click', resetSpellArea);