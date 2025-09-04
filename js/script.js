document.addEventListener('DOMContentLoaded', function() {
    const sidebar = document.querySelector('.sidebar');
    const toggleBtn = document.querySelector('.toggle-btn');
    const overlay = document.querySelector('.overlay');
    const mainContent = document.querySelector('.main-content');
    
    // Check if we're on mobile
    function isMobile() {
        return window.innerWidth <= 768;
    }
    
    // Toggle sidebar function
    function toggleSidebar() {
        if (isMobile()) {
            sidebar.classList.toggle('open');
            overlay.classList.toggle('active');
            
            // Prevent scrolling when sidebar is open on mobile
            document.body.style.overflow = sidebar.classList.contains('open') ? 'hidden' : '';
        } else {
            sidebar.classList.toggle('collapsed');
            mainContent.style.marginLeft = sidebar.classList.contains('collapsed') ? '0' : '250px';
        }
        
        // Add animation to button
        toggleBtn.classList.add('animate');
        setTimeout(() => {
            toggleBtn.classList.remove('animate');
        }, 500);
    }
    
    // Toggle sidebar when button is clicked
    toggleBtn.addEventListener('click', toggleSidebar);
    
    // Close sidebar when overlay is clicked (mobile only)
    overlay.addEventListener('click', function() {
        if (isMobile()) {
            sidebar.classList.remove('open');
            overlay.classList.remove('active');
            document.body.style.overflow = '';
        }
    });
    
    // Handle window resize
    window.addEventListener('resize', function() {
        if (!isMobile()) {
            // Reset for desktop
            sidebar.classList.remove('open');
            overlay.classList.remove('active');
            document.body.style.overflow = '';
            
            // If sidebar was collapsed on desktop, maintain that state
            if (sidebar.classList.contains('collapsed')) {
                mainContent.style.marginLeft = '0';
            } else {
                mainContent.style.marginLeft = '250px';
            }
        } else {
            // Reset for mobile
            sidebar.classList.remove('collapsed');
            mainContent.style.marginLeft = '0';
        }
    });
    
    // Initialize based on screen size
    if (isMobile()) {
        sidebar.classList.remove('collapsed');
        mainContent.style.marginLeft = '0';
    } else {
        sidebar.classList.remove('open');
        overlay.classList.remove('active');
        mainContent.style.marginLeft = '250px';
    }
});