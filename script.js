// Get references to DOM elements
const discountInput = document.getElementById('discount');
const applyDiscountBtn = document.getElementById('apply-discount');
const currentPriceElement = document.getElementsByClassName('current-price')[0];
const originalPriceElement = document.getElementsByClassName('original-price')[0];
const cardElement = document.getElementsByClassName('card')[0];
const quantityInput = document.getElementById('qty');
const totalElement = document.getElementById('total');
const addToCartBtn = document.getElementsByClassName('add-to-cart')[0];

// Store the original prices
const originalListPrice = 169.99;
const originalSalePrice = 149.99;
let currentSalePrice = originalSalePrice; // Track current sale price for quantity calculations

// Function to calculate and apply discount
function applyDiscount() {
    // Get the discount percentage from input
    const discountPercentage = parseFloat(discountInput.value);
    
    // Validate input
    if (isNaN(discountPercentage) || discountPercentage < 0 || discountPercentage > 100) {
        alert('Please enter a valid discount percentage between 0 and 100');
        return;
    }
    
    // Calculate new sale price using the original list price
    const newSalePrice = originalListPrice - (originalListPrice * discountPercentage / 100);
    currentSalePrice = newSalePrice; // Update current sale price for quantity calculations
    
    // Update the price display
    currentPriceElement.textContent = `$${newSalePrice.toFixed(2)}`;
    
    // Show original price if there's a discount
    if (discountPercentage > 0) {
        originalPriceElement.textContent = `$${originalListPrice.toFixed(2)}`;
    } else {
        originalPriceElement.textContent = '';
    }
    
    // Change background color based on discount percentage
    if (discountPercentage >= 50) {
        cardElement.style.backgroundColor = "lightyellow";
    } else {
        cardElement.style.backgroundColor = "white";
    }
    
    // Update total when discount is applied
    calculateTotal();
}

// Function to calculate and display total price
function calculateTotal() {
    const quantity = parseInt(quantityInput.value) || 1;
    const total = currentSalePrice * quantity;
    totalElement.textContent = `Total: $${total.toFixed(2)}`;
}

// Add event listener to the apply discount button
applyDiscountBtn.addEventListener('click', applyDiscount);

// Add event listener for quantity changes
quantityInput.addEventListener('input', calculateTotal);
quantityInput.addEventListener('change', calculateTotal);

// Initialize total display when page loads
calculateTotal();

// Add to Cart button animation
addToCartBtn.addEventListener('click', function() {
    // Store original values
    const originalText = addToCartBtn.innerHTML;
    const originalBackgroundColor = addToCartBtn.style.backgroundColor || '';
    
    // Change button appearance
    addToCartBtn.innerHTML = 'Added!';
    addToCartBtn.style.backgroundColor = 'gray';
    
    // Reset after 1.5 seconds
    setTimeout(() => {
        addToCartBtn.innerHTML = originalText;
        addToCartBtn.style.backgroundColor = originalBackgroundColor;
    }, 1500);
});

// Optional: Allow Enter key to apply discount
discountInput.addEventListener('keypress', function(event) {
    if (event.key === 'Enter') {
        applyDiscount();
    }
});
