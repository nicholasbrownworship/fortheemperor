// 1. DATA LISTS
const firstNames = ["Blood", "Dark", "Imperial", "Void", "Solar", "Space", "Ultra", "Night", "Iron", "Storm"];
const lastNames = ["Fists", "Angels", "Wolves", "Scars", "Hands", "Templars", "Guard", "Dragons", "Ravens", "Lords"];

const geneseeds = [
    "Ultramarines (Stable)", 
    "Blood Angels (The Flaw)", 
    "Imperial Fists (Stubborn)", 
    "White Scars (Fast)", 
    "Salamanders (Resilient)",
    "Raven Guard (Stealthy)",
    "Iron Hands (Calculated)"
];

const tactics = [
    "Orbital Drop Assault",
    "Siege Warfare",
    "Hit and Run",
    "Armored Spearhead",
    "Close Quarters Purge"
];

// --- COLOR PALETTES (Hex Codes) ---
const colors = {
    reds:   ["#8a0303", "#ff0000", "#600000"],
    blues:  ["#003366", "#0055ff", "#001133"],
    darks:  ["#1a1a1a", "#000000", "#2b2b2b"],
    golds:  ["#ffd700", "#c5b358", "#996515"],
    whites: ["#ffffff", "#f0f0f0", "#dcdcdc"]
};

// 2. LOGIC FUNCTIONS
function getRandomItem(array) {
    return array[Math.floor(Math.random() * array.length)];
}

// 3. MAIN ACTION
document.getElementById('generate-btn').addEventListener('click', function() {
    
    // A. Generate Identity
    const name1 = getRandomItem(firstNames);
    const name2 = getRandomItem(lastNames);
    const fullName = `${name1} ${name2}`;
    
    const gene = getRandomItem(geneseeds);
    const tac = getRandomItem(tactics);

    // B. "SMART" COLOR LOGIC
    let primaryColor = "#333333"; // default grey
    let secondaryColor = "#ffffff"; // default white

    // LOGIC: If the name is "Blood"...
    if (name1 === "Blood" || name2 === "Blood") {
        // Option 1: Pick from Red, Black, or Blue
        const options = [...colors.reds, ...colors.darks, ...colors.blues]; 
        primaryColor = getRandomItem(options);

        // Logic check: If we didn't pick red for the main armor, force red shoulders
        // This gives you the "Blue with Red accents" look you mentioned.
        if (!colors.reds.includes(primaryColor)) {
            secondaryColor = getRandomItem(colors.reds);
        } else {
            // If armor is red, make shoulders Black or Gold
            secondaryColor = getRandomItem([...colors.darks, ...colors.golds]);
        }
    } 
    
    // LOGIC: If the name is "Dark", "Night", or "Void"...
    else if (["Dark", "Night", "Void", "Ravens"].includes(name1)) {
        primaryColor = getRandomItem([...colors.darks, "#191970"]); // Black or Midnight Blue
        secondaryColor = getRandomItem([...colors.whites, ...colors.blues]); // High contrast
    }

    // LOGIC: If the name is "Imperial", "Iron", or "Fists"...
    else if (["Imperial", "Iron", "Fists"].includes(name1)) {
        primaryColor = getRandomItem([...colors.golds, "#ffd700"]); // Yellows/Golds
        secondaryColor = getRandomItem(colors.darks);
    }

    // FALLBACK: If no special rules apply, go totally random
    else {
        const allColors = [...colors.reds, ...colors.blues, ...colors.darks, ...colors.golds, ...colors.whites];
        primaryColor = getRandomItem(allColors);
        secondaryColor = getRandomItem(allColors);
    }

    // C. Apply Data to HTML
    document.getElementById('chapter-name').textContent = fullName;
    document.getElementById('geneseed').textContent = gene;
    document.getElementById('tactic').textContent = tac;

    // D. Apply Colors to CSS
    document.getElementById('armor-chest').style.backgroundColor = primaryColor;
    document.getElementById('armor-helmet').style.backgroundColor = primaryColor;
    
    document.getElementById('armor-left').style.backgroundColor = secondaryColor;
    document.getElementById('armor-right').style.backgroundColor = secondaryColor;
});
