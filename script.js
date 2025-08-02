document.addEventListener('DOMContentLoaded', () => {
    // --- STATE ---
    let cart = [];

    // --- ELEMENT SELECTORS ---
    const addToCartButtons = document.querySelectorAll('.add-to-cart-btn');
    const cartItemsList = document.getElementById('cart-items');
    const cartTotalElement = document.getElementById('cart-total');
    const cartCountElement = document.getElementById('cart-count');
    const branchSelector = document.getElementById('branch');
    const editModeToggle = document.getElementById('edit-mode-toggle');
    const productGrid = document.getElementById('product-grid');

    // --- FUNCTIONS ---

    /**
     * Updates the entire cart UI based on the current state of the 'cart' array.
     */
    function updateCartUI() {
        cartItemsList.innerHTML = '';
        let totalPrice = 0;
        let totalItems = 0;

        cart.forEach(item => {
            const li = document.createElement('li');
            li.textContent = `${item.name} (x${item.quantity}) - $${(item.price * item.quantity).toFixed(2)}`;
            cartItemsList.appendChild(li);
            totalPrice += item.price * item.quantity;
            totalItems += item.quantity;
        });

        cartTotalElement.textContent = `Total: $${totalPrice.toFixed(2)}`;
        cartCountElement.textContent = totalItems;
    }

    /**
     * Adds an item to the cart or increments its quantity if it already exists.
     */
    function addToCart(id, name, price) {
        const existingItem = cart.find(item => item.id === id);
        if (existingItem) {
            existingItem.quantity++;
        } else {
            cart.push({ id, name, price, quantity: 1 });
        }
        updateCartUI();
    }

    /**
     * Updates the product's data attributes when its name is edited.
     */
    function handleNameEdit(event) {
        const card = event.target.closest('.product-card');
        card.dataset.name = event.target.textContent;
    }

    /**
     * Updates the product's data attributes when its price is edited.
     */
    function handlePriceEdit(event) {
        const card = event.target.closest('.product-card');
        const newPrice = parseFloat(event.target.textContent);
        if (!isNaN(newPrice) && newPrice >= 0) {
            card.dataset.price = newPrice.toFixed(2);
             // Optionally re-render the price to format it correctly
            event.target.textContent = newPrice.toFixed(2);
        } else {
            // Revert to old price if input is invalid
            event.target.textContent = parseFloat(card.dataset.price).toFixed(2);
        }
    }

    /**
     * Toggles the edit mode for all products.
     */
    function toggleEditMode(isEditMode) {
        const editableNames = productGrid.querySelectorAll('.product-name');
        const editablePriceSpans = productGrid.querySelectorAll('.product-price span');

        editableNames.forEach(name => {
            name.setAttribute('contenteditable', isEditMode);
            if(isEditMode) {
                name.addEventListener('blur', handleNameEdit);
            } else {
                name.removeEventListener('blur', handleNameEdit);
            }
        });

        editablePriceSpans.forEach(priceSpan => {
            priceSpan.setAttribute('contenteditable', isEditMode);
             if(isEditMode) {
                priceSpan.addEventListener('blur', handlePriceEdit);
            } else {
                priceSpan.removeEventListener('blur', handlePriceEdit);
            }
        });
    }

    // --- EVENT LISTENERS ---

    // Add-to-cart buttons
    addToCartButtons.forEach(button => {
        button.addEventListener('click', (event) => {
            const card = event.target.closest('.product-card');
            const id = card.dataset.id;
            const name = card.dataset.name;
            const price = parseFloat(card.dataset.price);
            addToCart(id, name, price);
        });
    });

    // Branch selector
    branchSelector.addEventListener('change', (event) => {
        alert(`Has cambiado a la sucursal: ${event.target.options[event.target.selectedIndex].text}`);
    });

    // Edit mode toggle
    editModeToggle.addEventListener('change', (event) => {
        toggleEditMode(event.target.checked);
    });

    // --- INITIALIZATION ---
    updateCartUI();
});
