document.addEventListener('DOMContentLoaded', () => {
    const bootScreen = document.getElementById('boot-screen');
    const content = document.getElementById('content');
    
    // Determine speed of the Machine Spirit (3 seconds)
    const bootTime = 3000;

    setTimeout(() => {
        // Hide boot screen
        bootScreen.style.display = 'none';
        
        // Reveal the Holy Data
        content.classList.remove('hidden');
        
        // Play a fake sound effect in console
        console.log("+++ AUDIO: COGITATOR_HUM_01.WAV +++");
        console.log("+++ PRAISE THE OMNISSIAH +++");
        
    }, bootTime);
});
