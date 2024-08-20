let clickTimeout = null;
const clickDelay = 300; // Time in milliseconds to differentiate between single and double click
let isDragging = false;
let draggedElement = null;

function getCurrentTime() {
    const now = new Date();
    let hours = now.getHours();
    let minutes = now.getMinutes();
    const ampm = hours >= 12 ? 'PM' : 'AM';

    // Convert hours from 24-hour format to 12-hour format
    hours = hours % 12;
    hours = hours ? hours : 12; // The hour '0' should be '12'
    
    // Add leading zero to minutes if needed
    minutes = minutes < 10 ? '0' + minutes : minutes;

    // Format time as HH:MM AM/PM
    const timeString = `${hours}:${minutes} ${ampm}`;
    return timeString;
}

document.getElementById("time").innerHTML = getCurrentTime();

function openWindow(windowId) {
    const windowElement = document.getElementById(windowId);
    windowElement.style.display = 'block';
}

function closeWindow(windowId) {
    const windowElement = document.getElementById(windowId);
    windowElement.style.display = 'none';
}

function handleIconClick(event) {
    const icon = event.currentTarget;
    const windowId = icon.getAttribute('data-window-id');
    
    if (clickTimeout) {
        clearTimeout(clickTimeout);
        clickTimeout = null;
        // Double-click detected
        openWindow(windowId);
    } else {
        // Set timeout for single click detection
        clickTimeout = setTimeout(() => {
            clickTimeout = null;
            // Single click detected; do nothing or perform other actions if needed
        }, clickDelay);
    }
}

const minimizeButtons = document.querySelectorAll('.window-btn.minimize');
const maximizeButtons = document.querySelectorAll('.window-btn.maximize');
const closeButtons = document.querySelectorAll('.window-btn.close'); // Added this line to select close buttons

minimizeButtons.forEach(button => {
    button.addEventListener('click', (event) => {
        const windowElement = event.target.closest('.window');
        windowElement.style.display = 'none'; // Minimize by hiding the window
    });
});

maximizeButtons.forEach(button => {
    button.addEventListener('click', (event) => {
        const windowElement = event.target.closest('.window');
        if (windowElement.classList.contains('maximized')) {
            windowElement.classList.remove('maximized');
            windowElement.style.width = '300px';
            windowElement.style.height = 'auto';
            windowElement.style.top = '20%';
            windowElement.style.left = '20%';
        } else {
            windowElement.classList.add('maximized');
            // Optional: Add logic for maximizing window
        }
    });
});

closeButtons.forEach(button => {
    button.addEventListener('click', (event) => {
        const windowElement = event.target.closest('.window');
        closeWindow(windowElement.id); // Close the window by using its id
    });
});

function makeIconDraggable(icon) {
    let offsetX, offsetY;

    icon.addEventListener('mousedown', (e) => {
        isDragging = true;
        draggedElement = icon;
        offsetX = e.clientX - icon.getBoundingClientRect().left;
        offsetY = e.clientY - icon.getBoundingClientRect().top;
        e.preventDefault(); // Prevent default behavior to avoid triggering other events
    });

    document.addEventListener('mousemove', (e) => {
        if (isDragging && draggedElement === icon) {
            icon.style.left = `${e.clientX - offsetX}px`;
            icon.style.top = `${e.clientY - offsetY}px`;
        }
    });

    document.addEventListener('mouseup', (e) => {
        if (isDragging && draggedElement === icon) {
            isDragging = false;
            draggedElement = null;
            e.preventDefault(); // Prevent default behavior to avoid unintended actions
        }
    });

    // Add click event handler for double-click detection
    icon.addEventListener('click', handleIconClick);
}

document.querySelectorAll('.desktop-icon').forEach(icon => {
    makeIconDraggable(icon);
});

// Position icons in a grid-like manner to avoid initial clumping
document.addEventListener('DOMContentLoaded', () => {
    const icons = document.querySelectorAll('.desktop-icon');
    icons.forEach((icon, index) => {
        const row = Math.floor(index / 5); // 5 icons per row
        const col = index % 5;
        icon.style.left = `${col * 110}px`; // Adjust spacing as needed
        icon.style.top = `${row * 110}px`; // Adjust spacing as needed
    });
});

function makeWindowDraggable(windowElement) {
    let offsetX, offsetY;
    let isDragging = false;

    // Mouse down event to start dragging
    windowElement.querySelector('.window-header').addEventListener('mousedown', (e) => {
        isDragging = true;
        offsetX = e.clientX - windowElement.getBoundingClientRect().left;
        offsetY = e.clientY - windowElement.getBoundingClientRect().top;
        e.preventDefault(); // Prevent default behavior to avoid triggering other events
    });

    // Mouse move event to move the window
    document.addEventListener('mousemove', (e) => {
        if (isDragging) {
            windowElement.style.left = `${e.clientX - offsetX}px`;
            windowElement.style.top = `${e.clientY - offsetY}px`;
            windowElement.style.position = 'absolute'; // Ensure the window is positioned absolutely
        }
    });

    // Mouse up event to stop dragging
    document.addEventListener('mouseup', () => {
        if (isDragging) {
            isDragging = false;
        }
    });
}

// Make all windows draggable
document.querySelectorAll('.window').forEach(windowElement => {
    makeWindowDraggable(windowElement);
});


function toggleStartMenu() {
    const startMenu = document.querySelector('.start-menu');
    // Toggle the visibility of the start menu
    if (startMenu.style.display === 'block') {
        startMenu.style.display = 'none';
    } else {
        startMenu.style.display = 'block';
    }
}

// Add event listener for Start button
const startButton = document.querySelector('.start-button');
startButton.addEventListener('click', toggleStartMenu);

function shutdown() {
    location.replace("https://www.google.com");
}
  