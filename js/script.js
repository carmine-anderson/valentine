/* ============================================
   Valentine's Day Website - Interactive Script
   ============================================ */

// CUSTOMIZE: Adjust animation parameters
const HEART_COUNT = 75; // Number of hearts in the animation
const ANIMATION_DURATION = 8000; // Duration in milliseconds
const NO_BUTTON_MOVE_DISTANCE = 150; // Maximum distance the No button can move

/* ============================================
   DOM Elements
   ============================================ */

const yesButton = document.getElementById('yes-button');
const noButton = document.getElementById('no-button');
const questionSection = document.getElementById('question-section');
const successSection = document.getElementById('success-section');
const heartRainContainer = document.getElementById('heart-rain-container');

/* ============================================
   No Button - Escape Logic
   ============================================ */

/**
 * Moves the No button to a random position when the user tries to hover over it
 * This creates the "impossible to click" effect
 */
function moveNoButton() {
    // Add moving class to change position to fixed
    noButton.classList.add('moving');
    
    // Get viewport dimensions
    const viewportWidth = window.innerWidth;
    const viewportHeight = window.innerHeight;
    
    // Get button dimensions
    const buttonRect = noButton.getBoundingClientRect();
    const buttonWidth = buttonRect.width;
    const buttonHeight = buttonRect.height;
    
    // Calculate safe boundaries (keeping button fully visible)
    const padding = 20;
    const maxX = viewportWidth - buttonWidth - padding;
    const maxY = viewportHeight - buttonHeight - padding;
    const minX = padding;
    const minY = padding;
    
    // Generate random position within safe boundaries
    let newX = Math.random() * (maxX - minX) + minX;
    let newY = Math.random() * (maxY - minY) + minY;
    
    // Ensure the new position is not too close to current position
    const currentX = buttonRect.left;
    const currentY = buttonRect.top;
    const minDistance = 100; // Minimum distance to move
    
    let attempts = 0;
    while (attempts < 10) {
        const distance = Math.sqrt(Math.pow(newX - currentX, 2) + Math.pow(newY - currentY, 2));
        if (distance >= minDistance) {
            break;
        }
        newX = Math.random() * (maxX - minX) + minX;
        newY = Math.random() * (maxY - minY) + minY;
        attempts++;
    }
    
    // Apply the new position
    noButton.style.left = `${newX}px`;
    noButton.style.top = `${newY}px`;
}

/**
 * Event listeners for No button
 * Using mouseenter for desktop and touchstart for mobile
 */
noButton.addEventListener('mouseenter', moveNoButton);
noButton.addEventListener('touchstart', (e) => {
    e.preventDefault();
    moveNoButton();
});

// Prevent the No button from being clicked
noButton.addEventListener('click', (e) => {
    e.preventDefault();
    moveNoButton();
});

/* ============================================
   Yes Button - Success Handler
   ============================================ */

/**
 * Handles the Yes button click
 * Hides the question, shows success message, and triggers heart rain
 */
function handleYesClick() {
    // Hide the question section with fade out
    questionSection.style.transition = 'opacity 0.5s ease-out';
    questionSection.style.opacity = '0';
    
    setTimeout(() => {
        questionSection.style.display = 'none';
        
        // Show success section
        successSection.style.display = 'block';
        successSection.style.opacity = '0';
        
        // Fade in success section
        setTimeout(() => {
            successSection.style.transition = 'opacity 0.5s ease-in';
            successSection.style.opacity = '1';
        }, 50);
        
        // Trigger heart rain animation
        createHeartRain();
    }, 500);
}

// Add event listener to Yes button
yesButton.addEventListener('click', handleYesClick);

// Keyboard accessibility for Yes button
yesButton.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        handleYesClick();
    }
});

/* ============================================
   Heart Rain Animation
   ============================================ */

/**
 * Creates a beautiful heart rain animation
 * Generates multiple heart emojis that fall from top to bottom
 */
function createHeartRain() {
    const heartEmojis = ['❤️', '💕', '💖', '💗', '💓', '💝', '💘', '💞'];
    const fragment = document.createDocumentFragment();
    
    // Create multiple hearts
    for (let i = 0; i < HEART_COUNT; i++) {
        const heart = document.createElement('div');
        heart.className = 'heart';
        
        // Random heart emoji
        heart.textContent = heartEmojis[Math.floor(Math.random() * heartEmojis.length)];
        
        // Random horizontal position
        const leftPosition = Math.random() * 100;
        heart.style.left = `${leftPosition}%`;
        
        // Random size
        const size = Math.random() * 1.5 + 1; // 1rem to 2.5rem
        heart.style.fontSize = `${size}rem`;
        
        // Random animation duration
        const duration = Math.random() * 3 + 3; // 3-6 seconds
        heart.style.animationDuration = `${duration}s`;
        
        // Random delay for staggered effect
        const delay = Math.random() * 2; // 0-2 seconds
        heart.style.animationDelay = `${delay}s`;
        
        // Random rotation
        const rotation = Math.random() * 360;
        heart.style.transform = `rotate(${rotation}deg)`;
        
        fragment.appendChild(heart);
    }
    
    // Add all hearts to the container at once (better performance)
    heartRainContainer.appendChild(fragment);
    
    // Clean up hearts after animation completes
    setTimeout(() => {
        heartRainContainer.innerHTML = '';
    }, ANIMATION_DURATION);
}

/* ============================================
   Accessibility Enhancements
   ============================================ */

/**
 * Check if user prefers reduced motion
 * If so, disable or simplify animations
 */
const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

if (prefersReducedMotion) {
    // Reduce heart count for users who prefer reduced motion
    HEART_COUNT = 20;
}

/* ============================================
   Responsive Adjustments
   ============================================ */

/**
 * Adjust No button behavior based on screen size
 */
function adjustForScreenSize() {
    const viewportWidth = window.innerWidth;
    
    if (viewportWidth < 768) {
        // Mobile: Ensure button container has enough space
        const buttonContainer = document.querySelector('.button-container');
        buttonContainer.style.minHeight = '250px';
    }
}

// Run on load
adjustForScreenSize();

// Run on resize
window.addEventListener('resize', adjustForScreenSize);

/* ============================================
   Performance Optimization
   ============================================ */

/**
 * Use requestAnimationFrame for smooth animations
 * This ensures animations run at 60fps
 */
let rafId;

function optimizeAnimations() {
    // Cancel any existing animation frame
    if (rafId) {
        cancelAnimationFrame(rafId);
    }
    
    // Request new animation frame
    rafId = requestAnimationFrame(() => {
        // Animation logic here if needed
    });
}

/* ============================================
   Error Handling
   ============================================ */

/**
 * Graceful error handling for missing elements
 */
if (!yesButton || !noButton || !questionSection || !successSection) {
    console.error('Required DOM elements not found. Please check your HTML structure.');
}

/* ============================================
   Initialize
   ============================================ */

/**
 * Initialize the application
 */
function init() {
    console.log('💕 Valentine\'s Day Website Loaded Successfully! 💕');
}

// Run initialization when DOM is fully loaded
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
} else {
    init();
}

/* ============================================
   Debug Mode (Optional)
   ============================================ */

// Uncomment the following to enable debug mode
// This will log useful information to the console

/*
window.addEventListener('load', () => {
    console.log('Debug Info:');
    console.log('Viewport:', window.innerWidth, 'x', window.innerHeight);
    console.log('Heart Count:', HEART_COUNT);
    console.log('Animation Duration:', ANIMATION_DURATION);
    console.log('Prefers Reduced Motion:', prefersReducedMotion);
});
*/
