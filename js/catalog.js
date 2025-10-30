document.addEventListener('DOMContentLoaded', function() {
    loadBooks();
    setupFilters();
});

let allBooks = [];

async function loadBooks() {
    try {
        const querySnapshot = await db.collection('books').get();
        allBooks = [];
        
        querySnapshot.forEach(doc => {
            allBooks.push({
                id: doc.id,
                ...doc.data()
            });
        });
        
        displayBooks(allBooks);
        setupPagination(allBooks);
    } catch (error) {
        console.error('Error loading books:', error);
    }
}

function displayBooks(books) {
    const container = document.getElementById('catalogBooks');
    container.innerHTML = '';
    
    books.forEach(book => {
        const bookElement = createBookElement(book, book.id);
        container.appendChild(bookElement);
    });
}

function setupFilters() {
    const categoryFilter = document.getElementById('categoryFilter');
    const priceFilter = document.getElementById('priceFilter');
    const sortFilter = document.getElementById('sortFilter');
    const clearFilters = document.getElementById('clearFilters');
    
    [categoryFilter, priceFilter, sortFilter].forEach(filter => {
        filter.addEventListener('change', applyFilters);
    });
    
    clearFilters.addEventListener('click', clearAllFilters);
}

function applyFilters() {
    let filteredBooks = [...allBooks];
    
    // Category filter
    const category = document.getElementById('categoryFilter').value;
    if (category) {
        filteredBooks = filteredBooks.filter(book => book.category === category);
    }
    
    // Price filter
    const priceRange = document.getElementById('priceFilter').value;
    if (priceRange) {
        const [min, max] = priceRange.split('-').map(Number);
        filteredBooks = filteredBooks.filter(book => {
            if (priceRange === '1000+') {
                return book.price >= 1000;
            }
            return book.price >= min && book.price <= max;
        });
    }
    
    // Sort
    const sortBy = document.getElementById('sortFilter').value;
    switch (sortBy) {
        case 'price-low':
            filteredBooks.sort((a, b) => a.price - b.price);
            break;
        case 'price-high':
            filteredBooks.sort((a, b) => b.price - a.price);
            break;
        case 'author':
            filteredBooks.sort((a, b) => a.author.localeCompare(b.author));
            break;
        default:
            filteredBooks.sort((a, b) => a.title.localeCompare(b.title));
    }
    
    displayBooks(filteredBooks);
    setupPagination(filteredBooks);
}

function clearAllFilters() {
    document.getElementById('categoryFilter').value = '';
    document.getElementById('priceFilter').value = '';
    document.getElementById('sortFilter').value = 'name';
    displayBooks(allBooks);
    setupPagination(allBooks);
}

function setupPagination(books) {
    // Implementation depends on your pagination needs
}