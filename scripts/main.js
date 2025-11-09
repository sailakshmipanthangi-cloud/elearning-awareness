// Example: Alert when a button is clicked
document.querySelectorAll('.cta-buttons button').forEach(button => {
    button.addEventListener('click', () => {
        console.log(`Navigating to ${button.textContent}`);
    });
});
