// 1. EXPANDED DATA LISTS
const firstNames = [
    "Astral", "Void", "Crimson", "Obsidian", "Solar", "Nova", 
    "Rift", "Storm", "Shadow", "Omega", "Iron", "Steel", 
    "Jade", "Toxic", "Venom", "Celestial", "Ghost", "Thunder",
    "Doom", "Star", "Night", "Burning", "Frozen", "Warp"
];

const lastNames = [
    "Wardens", "Knights", "Scythes", "Castellans", "Lords", 
    "Paladins", "Crusaders", "Raiders", "Hawks", "Griffons", 
    "Skulls", "Ghosts", "Sentinels", "Reapers", "Stalkers",
    "Brethren", "Sons", "Hammers", "Shields", "Vipers"
];

const geneseeds = [
    "Unknown / Chimeric",
    "Ultramarines (Stable)",
    "Blood Angels (The Flaw)",
    "Imperial Fists (Stubborn)",
    "White Scars (Fast)",
    "Salamanders (Resilient)",
    "Raven Guard (Stealthy)",
    "Iron Hands (Calculated)",
    "Space Wolves (Mutated)"
];

const tactics = [
    "Orbital Drop Assault",
    "Siege Warfare",
    "Hit and Run",
    "Armored Spearhead",
    "Close Quarters Purge",
    "Terror Tactics",
    "Xenos Hunters",
    "Daemon Banishing"
];

// --- COLOR PALETTES ---
const palette = {
    reds:    ["#8a0303", "#ff0000", "#600000", "#b30000"],
    blues:   ["#003366", "#0055ff", "#001133", "#4169e1"],
    greens:  ["#006400", "#32cd32", "#2e8b57", "#00ff00"],
    purples: ["#4b0082", "#800080", "#9932cc", "#2e0854"],
    darks:   ["#1a1a1a", "#000000", "#2b2b2b", "#363636"],
    golds:   ["#ffd700", "#c5b358", "#DAA520", "#b8860b"],
    whites:  ["#ffffff", "#f0f0f0", "#dcdcdc", "#a9a9a9"],
    icy:     ["#00ffff", "#e0ffff", "#add8e6"]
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
    
    // B. LOGIC: Decide Colors based on the Name
    let primary = "#333333"; 
    let secondary = "#ffffff"; 

    // Rule 1: The "Nature/Poison" Rule
    if (["Jade", "Toxic", "Venom", "Forest"].includes(name1) || ["Vipers", "Snakes"].includes(name2)) {
        primary = getRandomItem(palette.greens);
        secondary = getRandomItem([...palette.darks, ...palette.purples]);
    }
    
    // Rule 2: The "Cold/Space" Rule
    else if (["Astral", "Void", "Star", "Celestial", "Warp"].includes(name1)) {
        primary = getRandomItem([...palette.blues, ...palette.purples, ...palette.darks]);
        secondary = getRandomItem([...palette.whites, ...palette.icy]);
    }

    // Rule 3: The "Aggressive" Rule
    else if (["Crimson", "Blood", "Red", "Burning", "Doom"].includes(name1)) {
        primary = getRandomItem(palette.reds);
        secondary = getRandomItem([...palette.darks, ...palette.golds]);
    }

    // Rule 4: The "Metallic" Rule
    else if (["Iron", "Steel", "Silver", "Golden"].includes(name1)) {
        primary = getRandomItem([...palette.darks, "#708090"]); // Greys/Gunmetal
        secondary = getRandomItem([...palette.golds, "#C0C0C0"]); // Gold/Silver accents
    }

    // Rule 5: The "Ice" Rule
    else if (["Frozen", "Ice", "Winter"].includes(name1)) {
        primary = getRandomItem(palette.whites);
        secondary = getRandomItem(palette.icy);
    }

    // Default: Total Random Chaos
    else {
        const allColors = Object.values(palette).flat();
        primary = getRandomItem(allColors);
        secondary = getRandomItem(allColors);
    }

    // C. Apply Data
    document.getElementById('chapter-name').textContent = fullName;
    document.getElementById('geneseed').textContent = getRandomItem(geneseeds);
    document.getElementById('tactic').textContent = getRandomItem(tactics);

    // D. Apply Colors
    document.getElementById('armor-chest').style.backgroundColor = primary;
    document.getElementById('armor-helmet').style.backgroundColor = primary;
    
    document.getElementById('armor-left').style.backgroundColor = secondary;
    document.getElementById('armor-right').style.backgroundColor = secondary;
});
