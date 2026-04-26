// Product Data
const products = [
    {
        id: 1,
        name: "Classic White T-Shirt",
        price: 29.99,
        category: "men",
        description: "A timeless classic white t-shirt made from 100% organic cotton. Perfect for everyday wear with a comfortable regular fit.",
        image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=400"
    },
    {
        id: 2,
        name: "Slim Fit Jeans",
        price: 79.99,
        category: "men",
        description: "Modern slim fit jeans with stretch denim for comfort and style. Features a classic 5-pocket design.",
        image: "https://images.unsplash.com/photo-1541099649105-f69ad21f3246?w=400"
    },
    {
        id: 3,
        name: "Casual Blazer",
        price: 149.99,
        category: "men",
        description: "Smart casual blazer perfect for office or evening wear. Made from premium wool blend fabric.",
        image: "https://images.unsplash.com/photo-1507679799987-c73779587ccf?w=400"
    },
    {
        id: 4,
        name: "Summer Dress",
        price: 89.99,
        category: "women",
        description: "Light and breezy summer dress with floral pattern. Perfect for warm weather occasions.",
        image: "https://images.unsplash.com/photo-1572804013309-59a88b7e92f1?w=400"
    },
    {
        id: 5,
        name: "Knit Sweater",
        price: 69.99,
        category: "women",
        description: "Cozy knit sweater with a relaxed fit. Made from soft acrylic blend for warmth and comfort.",
        image: "https://images.unsplash.com/photo-1576566588028-4147f3842f27?w=400"
    },
    {
        id: 6,
        name: "High-Waist Pants",
        price: 59.99,
        category: "women",
        description: "Elegant high-waist pants with a flattering fit. Perfect for both casual and formal occasions.",
        image: "https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?w=400"
    },
    {
        id: 7,
        name: "Leather Handbag",
        price: 129.99,
        category: "accessories",
        description: "Genuine leather handbag with multiple compartments. A stylish and practical accessory.",
        image: "https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=400"
    },
    {
        id: 8,
        name: "Classic Watch",
        price: 199.99,
        category: "accessories",
        description: "Elegant classic watch with leather strap. Water-resistant with Japanese movement.",
        image: "https://images.unsplash.com/photo-1524592094714-0f0654e20314?w=400"
    },
    {
        id: 9,
        name: "Sunglasses",
        price: 49.99,
        category: "accessories",
        description: "UV protection sunglasses with a timeless design. Lightweight and durable frame.",
        image: "https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=400"
    },
    {
        id: 10,
        name: "Denim Jacket",
        price: 99.99,
        category: "men",
        description: "Classic denim jacket with a modern fit. Features button closure and multiple pockets.",
        image: "https://images.unsplash.com/photo-1520975661595-6453be3f7070?w=400"
    },
    {
        id: 11,
        name: "Silk Scarf",
        price: 39.99,
        category: "accessories",
        description: "Luxurious silk scarf with elegant pattern. Perfect accessory for any outfit.",
        image: "https://images.unsplash.com/photo-1584030373081-f37b7bb4faae?w=400"
    },
    {
        id: 12,
        name: "Evening Gown",
        price: 199.99,
        category: "women",
        description: "Stunning evening gown perfect for special occasions. Elegant silhouette with flowing fabric.",
        image: "https://images.unsplash.com/photo-1566174053879-31528523f8ae?w=400"
    }
];

// Cart Functions
function getCart() {
    const cart = localStorage.getItem('cart');
    return cart ? JSON.parse(cart) : [];
}

function saveCart(cart) {
    localStorage.setItem('cart', JSON.stringify(cart));
    updateCartCount();
}

function addToCart(productId, quantity = 1, size = null) {
    const cart = getCart();
    const existingItem = cart.find(item => item.productId === productId && item.size === size);

    if (existingItem) {
        existingItem.quantity += quantity;
    } else {
        cart.push({ productId, quantity, size });
    }

    saveCart(cart);
    alert('Added to cart!');
}

function removeFromCart(index) {
    const cart = getCart();
    cart.splice(index, 1);
    saveCart(cart);
    renderCart();
}

function updateQuantity(index, change) {
    const cart = getCart();
    if (cart[index]) {
        cart[index].quantity += change;
        if (cart[index].quantity <= 0) {
            cart.splice(index, 1);
        }
        saveCart(cart);
        renderCart();
    }
}

function updateCartCount() {
    const cart = getCart();
    const count = cart.reduce((total, item) => total + item.quantity, 0);
    document.querySelectorAll('.cart-count').forEach(el => {
        el.textContent = count;
    });
}

// Initialize cart count on page load
document.addEventListener('DOMContentLoaded', () => {
    updateCartCount();
});
