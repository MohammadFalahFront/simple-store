let allProducts = [];

fetch('./products_data.json')
    .then(response => response.json())
    .then(data => {
        allProducts = data;
        displayProducts(allProducts);
    })
    .catch(error => console.error(error));

const searchInput = document.getElementById('search');

if (searchInput) {
    searchInput.addEventListener('input', (e) => {
        const searchTerm = e.target.value.toLowerCase();
        const filteredProducts = allProducts.filter(product =>
            product.title.toLowerCase().includes(searchTerm)
        );
        displayProducts(filteredProducts);
    });
}

function clearActiveClass() {
    const categoryItems = document.querySelectorAll('.catagory li');
    categoryItems.forEach(item => item.classList.remove('active'));
}

function filterByCategory(category) {
    clearActiveClass();
    const activeItem = document.querySelector(`.catagory li[onclick="filterByCategory('${category}')"]`);
    if (activeItem) {
        activeItem.classList.add('active');
    }
    if (category === 'All products') {
        displayProducts(allProducts);
    } else {
        const filteredProducts = allProducts.filter(product =>
            product.category === category
        );
        displayProducts(filteredProducts);
    }
}



function displayProducts(productsData) {
    const container = document.querySelector('.products');
    container.innerHTML = '';

    if (productsData.length === 0) {
        container.innerHTML = '<p>No products found.</p>';
        return;
    }

    productsData.forEach(product => {
        const productDiv = document.createElement('div');
        productDiv.className = 'product';

        productDiv.innerHTML = `
            <div class="img-box review-trigger" style="cursor: pointer;">
                <img src="${product.image}" alt="${product.brand}">
            </div>

            <div class="info">
                <p class="Brand">${product.brand}</p>
                <h2 class="Title">${product.title}</h2>
                <p class="Description">${product.description}</p>

                <div class="product-actions">
                    <div>
                        <p class="price">$${product.price.toFixed(2)}</p>
                        <span style="color: ${product.stock ? '#009966' : '#ff0000'};">
                            ${product.stock ? 'In Stock' : 'Out of Stock'}
                        </span>
                    </div>

                    <button>
                        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" color="#fff" viewBox="0 0 24 24">
                            <path fill="currentColor" d="M7 22q-.825 0-1.412-.587T5 20t.588-1.412T7 18t1.413.588T9 20t-.587 1.413T7 22m10 0q-.825 0-1.412-.587T15 20t.588-1.412T17 18t1.413.588T19 20t-.587 1.413T17 22M6.15 6l2.4 5h7l2.75-5zM5.2 4h16.5l-4.975 9H8.1L7 15h12v2H3.625L6.6 11.6L3 4H1V2h3.25zm3.35 7h7z" />
                        </svg>
                        Add
                    </button>
                </div>
            </div>
        `;

        const trigger = productDiv.querySelector('.review-trigger');
        trigger.addEventListener('click', () => {
            showReviewPopup(product);
        });

        container.appendChild(productDiv);
    });
}

function showReviewPopup(product) {
    let reviewSection = document.querySelector('.review');

    if (!reviewSection) {
        reviewSection = document.createElement('div');
        reviewSection.className = 'review';
        document.body.appendChild(reviewSection);
    }

    reviewSection.style.display = 'block';

    reviewSection.innerHTML = `
        <div class="img-box">
            <img src="${product.image}" alt="${product.brand}">
        </div>
        <h2>Review for ${product.title}</h2>
        <p>${product.description}</p>
        <p>Price: $${product.price.toFixed(2)}</p>
        <button onclick="this.parentElement.style.display='none'">Close</button>
    `;
}