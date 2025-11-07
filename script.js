// Simple animation for hero icon
document.addEventListener('DOMContentLoaded', function() {
    const pulseElement = document.querySelector('.pulse');
    if (pulseElement) {
        pulseElement.style.animation = 'pulse 2s infinite';
    }
});