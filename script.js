// 1. DATA LISTS
const firstNames = ["Crimson", "Iron", "Blood", "Dark", "Imperial", "Void", "Solar", "Space", "Ultra", "Night"];
const lastNames = ["Fists", "Angels", "Wolves", "Scars", "Hands", "Templars", "Guard", "Dragons", "Ravens"];

const geneseeds = [
    "Ultramarines (Stable)", 
    "Blood Angels (The Flaw)", 
    "Imperial Fists (Stubborn)", 
    "White Scars (Fast)", 
    "Salamanders (Resilient)",
    "Raven Guard (Stealthy)"
];

const tactics = [
    "Orbital Drop Assault",
    "Siege Warfare",
    "Hit and Run",
    "Armored Spearhead",
    "Close Quarters Purge"
];

// 2. LOGIC FUNCTIONS
function getRandomItem(array) {
    return array[Math.floor(Math.random() * array.length)];
}

function getRandomColor() {
    // Generates a random hex color
    const letters = '0123456789ABCDEF';
    let color = '#';
    for (let i = 0; i < 6; i++) {
        color += letters[Math.floor(Math.random() * 16)];
    }
    return color;
}

// 3. MAIN ACTION
document.getElementById('generate-btn').addEventListener('click', function() {
    
    // Pick Names and Stats
    const name1 = getRandomItem(firstNames);
    const name2 = getRandomItem(lastNames);
    const gene = getRandomItem(geneseeds);
    const tac = getRandomItem(tactics);

    // Pick Colors
    const primaryColor = getRandomColor();
    const secondaryColor = getRandomColor();

    // Update Text
    document.getElementById('chapter-name').textContent = `${name1} ${name2}`;
    document.getElementById('geneseed').textContent = gene;
    document.getElementById('tactic').textContent = tac;

    // Update Visuals (The Armor)
    document.getElementById('armor-chest').style.backgroundColor = primaryColor;
    document.getElementById('armor-helmet').style.backgroundColor = primaryColor;
    
    // Pauldrons (Shoulders) get the secondary color
    document.getElementById('armor-left').style.backgroundColor = secondaryColor;
    document.getElementById('armor-right').style.backgroundColor = secondaryColor;
});
