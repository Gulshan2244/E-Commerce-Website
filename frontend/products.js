// Product Data
const PRODUCTS = [
  // Electronics
  {
    id: "el-1",
    title: "Budget Smartphone",
    image: "https://m.media-amazon.com/images/I/61dzp1dy2lL.jpg",
    price: 6999,
    mrp: 8999,
    rating: 4.2,
    category: "electronics"
  },
  {
    id: "el-2",
    title: "Wireless Headphones",
    image: "https://encrypted-tbn0.gstatic.com/shopping?q=tbn:ANd9GcTwFIiy0KHWGVoxpyomspygN5v1Lb9_PULRaLCT1X3__ox21zvC4CJEZ8P5YyjcIS_FII2uGEJS9nu_mriznzXExF46hB75zi8t5zIs8YZAHc2W0ZN4L2fSK0U",
    price: 999,
    mrp: 1999,
    rating: 4.0,
    category: "electronics"
  },
  {
    id: "el-3",
    title: "Laptop 14”",
    image: "https://m.media-amazon.com/images/I/41x1C94RukL.jpg",
    price: 29999,
    mrp: 35999,
    rating: 4.4,
    category: "electronics"
  },
  {
    id: "el-4",
    title: "Smart Watch",
    image: "https://m.media-amazon.com/images/I/61UvXTHBVgL.jpg",
    price: 1499,
    mrp: 2499,
    rating: 3.9,
    category: "electronics"
  },
  {
    id: "el-5",
    title: "Bluetooth Speaker",
    image: "https://m.media-amazon.com/images/I/415Zv3bIUtL.jpg",
    price: 799,
    mrp: 1499,
    rating: 4.1,
    category: "electronics"
  },
  
  // Fashion
  {
    id: "fa-1",
    title: "Trendy T-Shirt",
    image: "https://via.placeholder.com/180x180/ffddcc/333333?text=T-Shirt",
    price: 499,
    mrp: 799,
    rating: 4.3,
    category: "fashion"
  },
  {
    id: "fa-2",
    title: "Sneakers",
    image: "https://m.media-amazon.com/images/I/51KyjQy8UsL._UY1000_.jpg",
    price: 999,
    mrp: 1699,
    rating: 4.1,
    category: "fashion"
  },
  {
    id: "fa-3",
    title: "Denim Jeans",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR2aEoyINj50pVcgEuTameq4Tby1-fcCsiNGQ&s",
    price: 1299,
    mrp: 1899,
    rating: 4.0,
    category: "fashion"
  },
  {
    id: "fa-4",
    title: "Wrist Watch",
    image: "https://m.media-amazon.com/images/I/71aslvftzeL._UY350_.jpg",
    price: 799,
    mrp: 1499,
    rating: 3.8,
    category: "fashion"
  },
  {
    id: "fa-5",
    title: "Sunglasses",
    image: "https://m.media-amazon.com/images/I/61XpOY9bBqL._UY1100_.jpg",
    price: 299,
    mrp: 599,
    rating: 4.2,
    category: "fashion"
  },
  
  // Grocery
  {
    id: "gr-1",
    title: "Rice & Grains (5kg)",
    image: "https://m.media-amazon.com/images/I/81GCF6Vj3JL._UF350,350_QL80_.jpg",
    price: 299,
    mrp: 399,
    rating: 4.4,
    category: "grocery"
  },
  {
    id: "gr-2",
    title: "Snacks Pack",
    image: "https://assets.aboutamazon.com/dims4/default/86034ae/2147483647/strip/true/crop/1280x720+0+0/resize/1280x720!/quality/90/?url=https%3A%2F%2Famazon-blogs-brightspot.s3.amazonaws.com%2F05%2F09%2Fcaf449c0490c86daadfa21a30d41%2Fmust-try-healthy-snacks.jpg",
    price: 99,
    mrp: 149,
    rating: 3.9,
    category: "grocery"
  },
  {
    id: "gr-3",
    title: "Cooking Oil (1L)",
    image: "https://m.media-amazon.com/images/I/71wVU7pgwAL._UF894,1000_QL80_.jpg",
    price: 149,
    mrp: 199,
    rating: 4.0,
    category: "grocery"
  },
  {
    id: "gr-4",
    title: "Tea & Coffee",
    image: "https://nxtby.com/media/catalog/category/thumbnail/Tea.jpg",
    price: 79,
    mrp: 120,
    rating: 4.1,
    category: "grocery"
  },
  {
    id: "gr-5",
    title: "Household Essentials",
    image: "https://d1sl07a7h3d3fr.cloudfront.net/admin/category/81510193-e214-493e-8c74-111c96d8988e-9.jpg",
    price: 59,
    mrp: 99,
    rating: 4.0,
    category: "grocery"
  }
];

// Helpers
const formatPrice = (n) => `₹${n.toLocaleString('en-IN')}`;

const calculateDiscount = (mrp, price) => {
  return Math.max(0, Math.round(((mrp - price) / mrp) * 100));
};

const generateStarRating = (rating) => {
  const fullStars = Math.floor(rating);
  const hasHalfStar = rating - fullStars >= 0.5;
  const emptyStars = 5 - fullStars - (hasHalfStar ? 1 : 0);
  
  return `
    ${'<i class="fa-solid fa-star"></i>'.repeat(fullStars)}
    ${hasHalfStar ? '<i class="fa-solid fa-star-half-stroke"></i>' : ''}
    ${'<i class="fa-regular fa-star"></i>'.repeat(emptyStars)}
    <span>${rating.toFixed(1)}</span>
  `;
};

// Generate product card HTML
const generateProductCard = (product) => {
  const discount = calculateDiscount(product.mrp, product.price);
  
  return `
    <div class="product-card" data-id="${product.id}">
      <button class="wish" title="Add to wishlist" aria-label="wishlist">
        <i class="fa-regular fa-heart"></i>
      </button>
      
      <div class="product-thumb">
        <img src="${product.image}" alt="${product.title}" loading="lazy">
      </div>
      
      <h3 title="${product.title}">${product.title}</h3>
      
      <div class="rating">
        ${generateStarRating(product.rating)}
      </div>
      
      <div class="price-row">
        <div class="price">${formatPrice(product.price)}</div>
        <div class="mrp">${formatPrice(product.mrp)}</div>
        <div class="off">${discount}% off</div>
      </div>
      
      <div class="card-actions">
        <button class="add-btn" data-add="${product.id}">
          <i class="fa-solid fa-cart-plus"></i> Add to Cart
        </button>
        <button class="add-btn">
          Buy Now
        </button>
      </div>
    </div>
  `;
};

// Render products by category
const renderProductsByCategory = (category, gridId) => {
  const gridElement = document.getElementById(gridId);
  if (!gridElement) return;
  
  const categoryProducts = PRODUCTS.filter(product => product.category === category);
  gridElement.innerHTML = categoryProducts.map(generateProductCard).join('');
  
  // Add event listeners to Add to Cart buttons
  gridElement.querySelectorAll('[data-add]').forEach(button => {
    button.addEventListener('click', (e) => {
      const productId = e.currentTarget.getAttribute('data-add');
      addToCart(productId);
    });               
  });
  
  // Add event listeners to wishlist buttons
  gridElement.querySelectorAll('.wish').forEach(button => {
    button.addEventListener('click', (e) => {
      e.currentTarget.classList.toggle('active');
      e.currentTarget.innerHTML = e.currentTarget.classList.contains('active') 
        ? '<i class="fa-solid fa-heart"></i>' 
        : '<i class="fa-regular fa-heart"></i>';
    });
  });
};

// Initialize on page load
document.addEventListener('DOMContentLoaded', () => {
  renderProductsByCategory('electronics', 'grid-electronics');
  renderProductsByCategory('fashion', 'grid-fashion');
  renderProductsByCategory('grocery', 'grid-grocery');
});