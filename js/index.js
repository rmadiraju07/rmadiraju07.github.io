// Get the audio element, logo element, and OK button
var startupSound = document.getElementById("startup");
var logo = document.getElementById("win95Logo");
var okButton = document.getElementById("okButton");
var notification = document.querySelector('.notification');

// Function to play sound and trigger boot sequence on logo click
function startBootupSequence() {
    // Play the startup sound
    startupSound.play();

    // Hide notification
    notification.style.display = 'none';
    document.querySelector('.loading-text').textContent = "Loading MS-DOS...";

    // Change loading text back to "Starting Windows 95..." after another 3 seconds
    setTimeout(() => {
        document.querySelector('.loading-text').textContent = "Starting Windows 95...";
    }, 3000);

    // Redirect to home.html after 9 seconds
    setTimeout(() => {
        window.location.href = "home.html";
    }, 6000);
}

// Add click event listener to the logo
logo.addEventListener('click', function() {
    startBootupSequence();
});

// Add click event listener to the OK button
okButton.addEventListener('click', function() {
    notification.style.display = 'none';
});
