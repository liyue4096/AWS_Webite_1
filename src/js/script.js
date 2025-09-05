/**
 * Hello World Website JavaScript (TypeScript-style)
 * Contains interactive functionality for the website with type annotations in comments
 */

/**
 * Shows a welcome message when the button is clicked
 * @returns {void}
 */
function showMessage() {
    alert("Hello! You've successfully created your first website with TypeScript-style JavaScript! 🎉");
}

/**
 * Initialize the website when DOM is loaded
 * @returns {void}
 */
document.addEventListener('DOMContentLoaded', function() {
    console.log('Hello World website loaded successfully with TypeScript-style JavaScript!');
    
    // Find DOM elements with type checking
    /** @type {HTMLElement | null} */
    const button = document.querySelector('.button');
    
    if (button) {
        console.log('Button found and ready for interaction');
        
        // Add proper event listener (alternative to inline onclick)
        button.addEventListener('click', function(event) {
            event.preventDefault();
            showMessage();
        });
    } else {
        console.warn('Button element not found');
    }
});

// Make showMessage available globally for inline onclick
window.showMessage = showMessage;
