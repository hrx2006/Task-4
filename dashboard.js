// Check if user is authenticated
document.addEventListener('DOMContentLoaded', function() {
    const currentUserString = sessionStorage.getItem('currentUser');
    
    if (!currentUserString) {
        // User not authenticated, redirect to login page
        window.location.href = 'index.html';
        return;
    }
    
    // Parse user data
    const user = JSON.parse(currentUserString);
    
    // Display user information
    document.getElementById('userName').textContent = user.name;
    document.getElementById('userUsername').textContent = user.username;
    
    // Handle logout
    document.getElementById('logoutBtn').addEventListener('click', function() {
        // Clear session storage
        sessionStorage.removeItem('currentUser');
        
        // Redirect to login page
        window.location.href = 'index.html';
    });
});

// Optional: Check authentication periodically
setInterval(function() {
    if (!sessionStorage.getItem('currentUser')) {
        window.location.href = 'index.html';
    }
}, 1000);