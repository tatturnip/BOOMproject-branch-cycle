
const productsList = document.querySelector('ul[name="products-list"]');
const newProductButton = document.querySelector('#new-product-button');
const productForm = document.querySelector('#product-form');
const confirmation = document.querySelector('#confirmation');
const returnLink = document.querySelector('#return-link');

// Load products from the API
async function getProducts() {
    const response = await fetch('http://localhost:5269/productAPI');

    if (!response.ok) {
        throw new Error('Could not load products');
    }

    const products = await response.json();

    productsList.innerHTML = '';

    products.forEach(product => {
        const listItem = document.createElement('li');

        listItem.textContent =
            `${product.name} - $${Number(product.price).toFixed(2)} - Inventory: ${product.inventory}`;

        productsList.appendChild(listItem);
    });
}

// Show the product creation form
newProductButton.addEventListener('click', () => {
    productForm.hidden = false;
    newProductButton.hidden = true;
    confirmation.hidden = true;
    returnLink.hidden = true;
});

// Save a new product
productForm.addEventListener('submit', async (event) => {
    event.preventDefault();

    const product = {
        name: document.querySelector('#product-name').value,
        price: Number(document.querySelector('#product-price').value),
        inventory: Number(document.querySelector('#product-inventory').value)
    };

    try {
        const response = await fetch('http://localhost:5269/productAPI', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(product)
        });

        if (!response.ok) {
            throw new Error('Could not create product');
        }

        await getProducts();

        productForm.hidden = true;
        confirmation.textContent = 'Product Created';
        confirmation.hidden = false;
        returnLink.hidden = false;

    } catch (error) {
        console.error('Product creation failed:', error);
    }
});

// Load products when the page opens
getProducts();
