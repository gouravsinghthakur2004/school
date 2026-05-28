document.addEventListener('DOMContentLoaded', function() {
    const tabs = document.querySelectorAll('.graph-tab');

    tabs.forEach(tab => {
        tab.addEventListener('click', function() {
            // Remove active classes from all items
            tabs.forEach(t => t.classList.remove('active'));
            
            // Apply active styles to the chosen tab target
            this.classList.add('active');
            
            const activeTabId = this.getAttribute('data-tab-id');
            console.log("Active Analytics View Selection shifted to:", activeTabId);
            
            // Optional: If you need to asynchronously pull or toggle separate chart sections, 
            // you can handle display switching logic here.
        });
    });
});