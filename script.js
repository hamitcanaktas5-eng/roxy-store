// DOM Elements
const splashScreen = document.getElementById('splashScreen');
const mainHeader = document.getElementById('mainHeader');
const hamburgerMenu = document.getElementById('hamburgerMenu');
const sidebar = document.getElementById('sidebar');
const closeMenu = document.getElementById('closeMenu');
const pages = document.querySelectorAll('.page');
const navLinks = document.querySelectorAll('.sidebar-nav a, .logo');
const purchaseButtons = document.querySelectorAll('.btn-purchase');
const purchaseModal = document.getElementById('purchaseModal');
const closeModal = document.getElementById('closeModal');
const closeModalButton = document.getElementById('closeModalButton');
const modalServiceTitle = document.getElementById('modalServiceTitle');
const reviewForm = document.getElementById('reviewForm');
const loadUserReviewsBtn = document.getElementById('loadUserReviews');
const userReviewsList = document.getElementById('userReviewsList');
const allReviewsList = document.getElementById('allReviewsList');
const userEmailForReviews = document.getElementById('userEmailForReviews');

// Sample reviews data (in a real app, this would come from a database)
let reviews = [
    {
        id: 1,
        name: "Ahmet Yılmaz",
        email: "ahmet@example.com",
        content: "WhatsApp global numara satın aldım, çok hızlı ve sorunsuz bir şekilde aktive edildi. Teşekkürler ROXY STORE!",
        date: "2023-10-15",
        reply: "Değerli müşterimiz, geri bildiriminiz için teşekkür ederiz. Memnuniyetiniz bizim için önemli. Size daha iyi hizmet verebilmek için çalışmaya devam edeceğiz."
    },
    {
        id: 2,
        name: "Zeynep Kaya",
        email: "zeynep@example.com",
        content: "Instagram takipçi satın aldım, gerçekten kaliteli ve aktif takipçiler geldi. Fiyat performans açısından harika.",
        date: "2023-10-10",
        reply: "Zeynep Hanım, değerlendirmeniz için çok teşekkür ederiz. Kaliteli hizmet anlayışımızı sürdürmek için çalışıyoruz. Tekrar görüşmek dileğiyle!"
    },
    {
        id: 3,
        name: "Mehmet Demir",
        email: "mehmet@example.com",
        content: "Telegram numarası için iletişime geçtim, çok ilgili ve hızlı bir şekilde yardımcı oldular. Tavsiye ederim.",
        date: "2023-10-05",
        reply: "Mehmet Bey, memnuniyetiniz bizim için çok değerli. Destek taleplerinizde her zaman yanınızdayız. Teşekkür ederiz."
    }
];

// Initialize the app
function initApp() {
    // Hide splash screen after 2 seconds and show header
    setTimeout(() => {
        splashScreen.classList.add('hidden');
        mainHeader.classList.add('visible');
        showPage('home');
        
        // Load all reviews
        displayAllReviews();
        
        // Check if admin (for demo purposes, we'll check URL parameter)
        checkAdminStatus();
    }, 2000);
    
    // Set up event listeners
    setupEventListeners();
}

// Set up all event listeners
function setupEventListeners() {
    // Hamburger menu toggle
    hamburgerMenu.addEventListener('click', () => {
        sidebar.classList.add('active');
    });
    
    // Close sidebar menu
    closeMenu.addEventListener('click', () => {
        sidebar.classList.remove('active');
    });
    
    // Navigation links
    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const pageId = link.getAttribute('data-page');
            
            // Close sidebar if open
            sidebar.classList.remove('active');
            
            // Show selected page
            showPage(pageId);
            
            // Update active nav link
            updateActiveNavLink(link);
        });
    });
    
    // Purchase buttons
    purchaseButtons.forEach(button => {
        button.addEventListener('click', () => {
            const service = button.getAttribute('data-service');
            const price = button.getAttribute('data-price');
            
            modalServiceTitle.textContent = `${service} - ${price}₺`;
            purchaseModal.classList.add('active');
        });
    });
    
    // Close modal buttons
    closeModal.addEventListener('click', () => {
        purchaseModal.classList.remove('active');
    });
    
    closeModalButton.addEventListener('click', () => {
        purchaseModal.classList.remove('active');
    });
    
    // Close modal when clicking outside
    purchaseModal.addEventListener('click', (e) => {
        if (e.target === purchaseModal) {
            purchaseModal.classList.remove('active');
        }
    });
    
    // Review form submission
    reviewForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        const reviewerName = document.getElementById('reviewerName').value;
        const reviewerEmail = document.getElementById('reviewerEmail').value;
        const reviewContent = document.getElementById('reviewContent').value;
        
        // Create new review
        const newReview = {
            id: reviews.length + 1,
            name: reviewerName,
            email: reviewerEmail,
            content: reviewContent,
            date: new Date().toISOString().split('T')[0],
            reply: ""
        };
        
        // Add to reviews array
        reviews.push(newReview);
        
        // Save to localStorage
        saveReviewsToLocalStorage();
        
        // Reset form
        reviewForm.reset();
        
        // Show success message
        alert('Değerlendirmeniz başarıyla gönderildi! Teşekkür ederiz.');
        
        // Show user's reviews if email matches
        if (userEmailForReviews.value === reviewerEmail) {
            displayUserReviews(reviewerEmail);
        }
        
        // Update all reviews display
        displayAllReviews();
    });
    
    // Load user reviews
    loadUserReviewsBtn.addEventListener('click', () => {
        const email = userEmailForReviews.value;
        
        if (!email) {
            alert('Lütfen e-posta adresinizi girin.');
            return;
        }
        
        displayUserReviews(email);
    });
    
    // Load reviews from localStorage on page load
    loadReviewsFromLocalStorage();
}

// Show a specific page
function showPage(pageId) {
    // Hide all pages
    pages.forEach(page => {
        page.classList.remove('active');
    });
    
    // Show selected page
    const activePage = document.getElementById(pageId);
    if (activePage) {
        activePage.classList.add('active');
    }
}

// Update active navigation link
function updateActiveNavLink(clickedLink) {
    // Remove active class from all nav links
    navLinks.forEach(link => {
        link.classList.remove('active');
    });
    
    // Add active class to clicked link
    clickedLink.classList.add('active');
    
    // Also update the corresponding sidebar link
    const pageId = clickedLink.getAttribute('data-page');
    const sidebarLink = document.querySelector(`.sidebar-nav a[data-page="${pageId}"]`);
    if (sidebarLink) {
        sidebarLink.classList.add('active');
    }
}

// Format name for display (e.g., "Ahmet Yılmaz" -> "Ahmet Y.")
function formatNameForDisplay(fullName) {
    const parts = fullName.split(' ');
    if (parts.length >= 2) {
        return `${parts[0]} ${parts[1].charAt(0)}.`;
    }
    return fullName;
}

// Save reviews to localStorage
function saveReviewsToLocalStorage() {
    localStorage.setItem('roxyStoreReviews', JSON.stringify(reviews));
}

// Load reviews from localStorage
function loadReviewsFromLocalStorage() {
    const storedReviews = localStorage.getItem('roxyStoreReviews');
    if (storedReviews) {
        reviews = JSON.parse(storedReviews);
        displayAllReviews();
    }
}

// Display all reviews
function displayAllReviews() {
    allReviewsList.innerHTML = '';
    
    if (reviews.length === 0) {
        allReviewsList.innerHTML = '<p style="text-align: center; grid-column: 1/-1;">Henüz değerlendirme bulunmamaktadır.</p>';
        return;
    }
    
    reviews.forEach(review => {
        const reviewElement = createReviewElement(review, true);
        allReviewsList.appendChild(reviewElement);
    });
}

// Display user reviews based on email
function displayUserReviews(email) {
    userReviewsList.innerHTML = '';
    
    const userReviews = reviews.filter(review => review.email === email);
    
    if (userReviews.length === 0) {
        userReviewsList.innerHTML = '<p style="text-align: center;">Bu e-posta adresi ile yapılmış değerlendirme bulunamadı.</p>';
        return;
    }
    
    userReviews.forEach(review => {
        const reviewElement = createReviewElement(review, false);
        userReviewsList.appendChild(reviewElement);
    });
}

// Create a review element
function createReviewElement(review, hideEmail = true) {
    const reviewCard = document.createElement('div');
    reviewCard.className = 'review-card';
    
    const formattedName = hideEmail ? formatNameForDisplay(review.name) : review.name;
    
    reviewCard.innerHTML = `
        <div class="review-header">
            <div class="reviewer-name">${formattedName}</div>
            <div class="review-date">${review.date}</div>
        </div>
        <div class="review-content">${review.content}</div>
    `;
    
    if (review.reply) {
        const replyElement = document.createElement('div');
        replyElement.className = 'admin-reply';
        replyElement.innerHTML = `
            <div class="admin-reply-header">
                <i class="fas fa-reply"></i>
                <span>ROXY STORE Yanıtı</span>
            </div>
            <div>${review.reply}</div>
        `;
        reviewCard.appendChild(replyElement);
    }
    
    return reviewCard;
}

// Check admin status (for demo - in real app, use proper authentication)
function checkAdminStatus() {
    // Check URL for admin parameter (for demo purposes only)
    const urlParams = new URLSearchParams(window.location.search);
    const isAdmin = urlParams.get('admin') === 'true';
    
    // In a real app, you would check login status or use proper authentication
    // For demo, we'll just show the admin link if ?admin=true is in URL
    if (isAdmin) {
        const adminLink = document.querySelector('.admin-link');
        if (adminLink) {
            adminLink.style.display = 'block';
        }
        
        // Store admin status in sessionStorage
        sessionStorage.setItem('isAdmin', 'true');
    }
    
    // Also check sessionStorage
    if (sessionStorage.getItem('isAdmin') === 'true') {
        const adminLink = document.querySelector('.admin-link');
        if (adminLink) {
            adminLink.style.display = 'block';
        }
    }
}

// Initialize the app when DOM is loaded
document.addEventListener('DOMContentLoaded', initApp);