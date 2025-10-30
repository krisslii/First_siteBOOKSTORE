// Firebase initialization and cart functionality
document.addEventListener('DOMContentLoaded', function() {
    // Initialize cart
    updateCartCount();
    
    // Search functionality
    const searchBtn = document.getElementById('searchBtn');
    const searchInput = document.getElementById('searchInput');
    
    if (searchBtn && searchInput) {
        searchBtn.addEventListener('click', performSearch);
        searchInput.addEventListener('keypress', function(e) {
            if (e.key === 'Enter') {
                performSearch();
            }
        });
    }
    
    // Load featured books on homepage
    if (document.getElementById('featuredBooks')) {
        loadFeaturedBooks();
    }
});

// Firebase function to load featured books
async function loadFeaturedBooks() {
    try {
        const featuredBooksContainer = document.getElementById('featuredBooks');
        const querySnapshot = await db.collection('books')
            .where('featured', '==', true)
            .limit(4)
            .get();
            
        featuredBooksContainer.innerHTML = '';
        
        querySnapshot.forEach(doc => {
            const book = doc.data();
            const bookElement = createBookElement(book, doc.id);
            featuredBooksContainer.appendChild(bookElement);
        });
    } catch (error) {
        console.error('Error loading featured books:', error);
    }
}

// Perform search
function performSearch() {
    const searchInput = document.getElementById('searchInput');
    const query = searchInput.value.trim();
    
    if (query) {
        window.location.href = `catalog.html?search=${encodeURIComponent(query)}`;
    }
}

// Cart management with localStorage (you can migrate this to Firebase later)
function getCart() {
    return JSON.parse(localStorage.getItem('cart')) || [];
}

function updateCartCount() {
    const cart = getCart();
    const cartCount = document.getElementById('cartCount');
    if (cartCount) {
        cartCount.textContent = cart.reduce((total, item) => total + item.quantity, 0);
    }
}

function addToCart(bookId, bookData) {
    const cart = getCart();
    const existingItem = cart.find(item => item.id === bookId);
    
    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({
            id: bookId,
            ...bookData,
            quantity: 1
        });
    }
    
    localStorage.setItem('cart', JSON.stringify(cart));
    updateCartCount();
    showNotification('Книга добавлена в корзину');
}

function showNotification(message) {
    // Create notification element
    const notification = document.createElement('div');
    notification.className = 'notification';
    notification.textContent = message;
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: #4CAF50;
        color: white;
        padding: 15px 20px;
        border-radius: 5px;
        z-index: 1000;
        animation: slideIn 0.3s ease;
    `;
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.remove();
    }, 3000);
}

// Utility function to create book elements
function createBookElement(book, bookId) {
    const bookDiv = document.createElement('div');
    bookDiv.className = 'book-card';
    bookDiv.innerHTML = `
        <img src="${book.image || 'images/placeholder-book.jpg'}" alt="${book.title}">
        <div class="book-info">
            <h3>${book.title}</h3>
            <p class="book-author">${book.author}</p>
            <p class="book-price">${book.price} руб.</p>
            <button class="btn btn-primary" onclick="addToCart('${bookId}', ${JSON.stringify(book).replace(/"/g, '&quot;')})">
                Добавить в корзину
            </button>
            <a href="book.html?id=${bookId}" class="btn btn-secondary">Подробнее</a>
        </div>
    `;
    return bookDiv;
}