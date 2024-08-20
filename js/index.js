setTimeout(() => {
    document.querySelector('.loading-text').textContent = "Loading MS-DOS...";
}, 3000);

setTimeout(() => {
    document.querySelector('.loading-text').textContent = "Starting Windows 95...";
}, 6000);

setTimeout(() => {
    window.location.href = "home.html"; // Redirect to home.html after 9 seconds
}, 9000);
