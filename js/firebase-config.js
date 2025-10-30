const firebaseConfig = {
  apiKey: "AIzaSyA3HnROQ_U3YGXfhrG7kldQr4nfbqlGOPs",
  authDomain: "bookshop-7053f.firebaseapp.com",
  projectId: "bookshop-7053f",
  storageBucket: "bookshop-7053f.firebasestorage.app",
  messagingSenderId: "635087427299",
  appId: "1:635087427299:web:46310c310cd736677ad7d6"
};
// Temporary mock for development - replace with real Firebase config later
const db = {
    collection: (name) => ({
        get: () => Promise.resolve({
            forEach: (callback) => {
                // Mock data
                const mockBooks = [
                    {
                        id: '1',
                        title: 'Мастер и Маргарита',
                        author: 'Михаил Булгаков',
                        price: 450,
                        category: 'fiction',
                        featured: true,
                        description: 'Великий роман о любви, искусстве и вечной борьбе добра и зла.',
                        image: 'images/books/master-i-margarita.jpg',
                        year: 1967,
                        isbn: '978-5-699-12345-6',
                        genre: 'Роман',
                        stock: 15
                    },
                    {
                        id: '2', 
                        title: 'Преступление и наказание',
                        author: 'Федор Достоевский',
                        price: 520,
                        category: 'fiction',
                        featured: true,
                        description: 'Классика русской литературы, исследующая темные стороны человеческой души.',
                        image: 'images/books/prestuplenie-i-nakazanie.jpg',
                        year: 1866,
                        isbn: '978-5-389-12345-7',
                        genre: 'Психологический роман',
                        stock: 12
                    },
                    {
                        id: '3',
                        title: '1984',
                        author: 'Джордж Оруэлл',
                        price: 380,
                        category: 'fiction',
                        featured: false,
                        description: 'Антиутопия о тоталитарном обществе и потере индивидуальности.',
                        image: 'images/books/1984.jpg',
                        year: 1949,
                        isbn: '978-5-17-123456-8',
                        genre: 'Антиутопия',
                        stock: 8
                    },
                    {
                        id: '4',
                        title: 'Краткая история времени',
                        author: 'Стивен Хокинг',
                        price: 620,
                        category: 'science',
                        featured: true,
                        description: 'Знаменитая книга о происхождении Вселенной и природе времени.',
                        image: 'images/books/kratkaya-istoriya-vremeni.jpg',
                        year: 1988,
                        isbn: '978-5-271-12345-9',
                        genre: 'Научно-популярная литература',
                        stock: 10
                    },
                    {
                        id: '5',
                        title: 'Маленький принц',
                        author: 'Антуан де Сент-Экзюпери',
                        price: 290,
                        category: 'children',
                        featured: true,
                        description: 'Философская сказка для детей и взрослых о дружбе и ответственности.',
                        image: 'images/books/malenkiy-prints.jpg',
                        year: 1943,
                        isbn: '978-5-389-12345-0',
                        genre: 'Детская литература',
                        stock: 20
                    },
                    {
                        id: '6',
                        title: '7 навыков высокоэффективных людей',
                        author: 'Стивен Кови',
                        price: 780,
                        category: 'business',
                        featured: false,
                        description: 'Классика литературы по саморазвитию и личной эффективности.',
                        image: 'images/books/7-navykov.jpg',
                        year: 1989,
                        isbn: '978-5-9614-12345-1',
                        genre: 'Саморазвитие',
                        stock: 18
                    }
                ];
                
                mockBooks.forEach(book => callback({ 
                    id: book.id, 
                    data: () => book 
                }));
            },
            docs: mockBooks.map(book => ({
                id: book.id,
                data: () => book
            }))
        }),
        where: (field, operator, value) => ({
            get: () => Promise.resolve({
                forEach: (callback) => {
                    const filteredBooks = mockBooks.filter(book => {
                        if (operator === '==') {
                            return book[field] === value;
                        }
                        return true;
                    });
                    filteredBooks.forEach(book => callback({
                        id: book.id,
                        data: () => book
                    }));
                },
                docs: filteredBooks.map(book => ({
                    id: book.id,
                    data: () => book
                }))
            }),
            limit: (count) => ({
                get: () => Promise.resolve({
                    forEach: (callback) => {
                        const limitedBooks = mockBooks.filter(book => {
                            if (operator === '==') {
                                return book[field] === value;
                            }
                            return true;
                        }).slice(0, count);
                        limitedBooks.forEach(book => callback({
                            id: book.id,
                            data: () => book
                        }));
                    },
                    docs: limitedBooks.map(book => ({
                        id: book.id,
                        data: () => book
                    }))
                })
            })
        }),
        doc: (id) => ({
            get: () => Promise.resolve({
                data: () => mockBooks.find(book => book.id === id),
                exists: !!mockBooks.find(book => book.id === id)
            })
        })
    })
};

// Mock other Firebase services if needed
const auth = {
    // Mock auth methods
};

const storage = {
    // Mock storage methods
};

console.log('Using mock Firebase database for development');