function nextPage() {
    window.location.href = "yes.html";
}

var transformX = 0;
var transformY = 0;

function moveButton() {
    var noButton = document.getElementById('noButton');
    if (!noButton) return;
    
    var container = noButton.closest('.buttons');
    if (!container) return;
    
    var isMobile = window.innerWidth <= 768;
    
    if (isMobile) {
        // On mobile, try to pick a transform that does NOT overlap the Yes button
        var yesButton = document.getElementById('yesButton');
        var noRect = noButton.getBoundingClientRect();
        var bw = noButton.offsetWidth, bh = noButton.offsetHeight;
        var attempts = 0;
        var placed = false;

        while (attempts < 10 && !placed) {
            var dx = Math.floor(Math.random() * 121) - 60; // -60..60
            var dy = Math.floor(Math.random() * 121) - 60;
            var candX = transformX + dx;
            var candY = transformY + dy;
            // clamp
            candX = Math.max(-120, Math.min(120, candX));
            candY = Math.max(-120, Math.min(120, candY));

            var candRect = {
                left: noRect.left + (candX - transformX),
                top: noRect.top + (candY - transformY),
                right: noRect.left + (candX - transformX) + bw,
                bottom: noRect.top + (candY - transformY) + bh
            };

            var overlap = false;
            if (yesButton) {
                var yesRect = yesButton.getBoundingClientRect();
                overlap = !(candRect.right < yesRect.left || candRect.left > yesRect.right || candRect.bottom < yesRect.top || candRect.top > yesRect.bottom);
            }

            if (!overlap) {
                transformX = candX;
                transformY = candY;
                noButton.style.transform = `translate(${transformX}px, ${transformY}px)`;
                placed = true;
            }
            attempts++;
        }
        // fallback: if couldn't find non-overlapping spot, still move a little
        if (!placed) {
            transformX += Math.floor(Math.random() * 41) - 20;
            transformY += Math.floor(Math.random() * 41) - 20;
            transformX = Math.max(-120, Math.min(120, transformX));
            transformY = Math.max(-120, Math.min(120, transformY));
            noButton.style.transform = `translate(${transformX}px, ${transformY}px)`;
        }
    } else {
        // On desktop, move to random position within container
        var containerRect = container.getBoundingClientRect();
        var buttonWidth = noButton.offsetWidth;
        var buttonHeight = noButton.offsetHeight;
        
        var maxX = Math.max(container.offsetWidth - buttonWidth - 20, 0);
        var maxY = Math.max(container.offsetHeight - buttonHeight - 20, 0);
        
        var attempts = 0;
        var x = 0, y = 0;
        var yesButton = document.getElementById('yesButton');
        var placed = false;

        while (attempts < 12 && !placed) {
            x = Math.random() * maxX;
            y = Math.random() * maxY;
            var candRect = { left: containerRect.left + x, top: containerRect.top + y, right: containerRect.left + x + buttonWidth, bottom: containerRect.top + y + buttonHeight };
            var overlap = false;
            if (yesButton) {
                var yesRect = yesButton.getBoundingClientRect();
                overlap = !(candRect.right < yesRect.left || candRect.left > yesRect.right || candRect.bottom < yesRect.top || candRect.top > yesRect.bottom);
            }
            if (!overlap) placed = true;
            attempts++;
        }
        noButton.style.position = 'absolute';
        noButton.style.left = `${x}px`;
        noButton.style.top = `${y}px`;
    }
}

// Add event support for both mouse and touch
document.addEventListener('DOMContentLoaded', function() {
    var noButton = document.getElementById('noButton');
    if (noButton) {
        // Mouse hover for desktop
        noButton.addEventListener('mouseover', moveButton, false);
        // Touch for mobile
        noButton.addEventListener('touchstart', moveButton, false);
        // Click for mobile (in case touch doesn't work)
        noButton.addEventListener('click', function(e) {
            e.preventDefault();
            moveButton();
            return false;
        }, false);
    }
});
