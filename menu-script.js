// Menu data
const menuData = {
    coffee: [
        {
            name: "Kopi Susu Aren",
            description: "Dua shot espresso dengan perpaduan manisnya gula aren dan susu segar",
            price: "Rp15.000",
            image: "img/menu/kopi/kopi susu aren.png"
        },
        {
            name: "Brownsugar Latte",
            description: "Kopi murni dengan rasa yang kuat dan khas",
            price: "Rp15.000",
            image: "img/menu/kopi/brownsugar latte.png"
        },
        {
            name: "Kopi Kentel",
            description: "Espresso dengan susu steamed dan foam yang lembut",
            price: "Rp15.000",
            image: "img/menu/kopi/kopi kentel.png"
        },
        {
            name: "Americano",
            description: "Espresso dengan air panas, rasa kopi yang ringan",
            price: "Rp18.000",
            image: "img/menu/kopi/americano.png"
        },
        {
            name: "Almond Latte",
            description: "Espresso dengan susu steamed yang creamy",
            price: "Rp23.000",
            image: "img/menu/kopi/almond latte.png"
        },
        {
            name: "Hazelnut Latte",
            description: "Kopi hitam dengan gula aren dan susu segar, manis dan creamy",
            price: "Rp20.000",
            image: "img/menu/kopi/hazelnut latte.png"
        },
        {
            name: "Caramel Latte",
            description: "Kopi hitam kental dengan gula, rasa kopi yang authentic",
            price: "Rp16.000",
            image: "img/menu/kopi/caramel latte.png"
        },
        {
            name: "Caffe Latte",
            description: "Latte dengan brown sugar, manis karamel yang menggoda",
            price: "Rp24.000",
            image: "img/menu/kopi/caffe latte.png"
        },
        {
            name: "Vanilla Latte",
            description: "Espresso dengan cokelat dan susu steamed, kombinasi sempurna",
            price: "Rp26.000",
            image: "img/menu/kopi/vanilla latte.png"
        },
        {
            name: "Montblanc Latte",
            description: "Espresso dengan caramel syrup dan susu steamed, manis dan lembut",
            price: "Rp27.000",
            image: "img/menu/kopi/montblanc latte.png"
        },
        {
            name: "Tiramisu Latte",
            description: "Kopi yang diseduh dingin selama 12 jam, rasa yang smooth dan tidak pahit",
            price: "Rp21.000",
            image: "img/menu/kopi/tiramisu latte.png"
        },
        {
            name: "Pandan Latte",
            description: "Espresso yang dituang di atas vanilla ice cream, kombinasi panas dan dingin",
            price: "Rp28.000",
            image: "img/menu/kopi/pandan latte.png"
        },
    ],
    "non-coffee": [
        {
            name: "Green tea latte",
            description: "Matcha premium dengan susu segar, rasa yang segar dan menenangkan",
            price: "Rp24.000",
            image: "img/menu/non kopi/green tea latte.png"
        },
        {
            name: "Lemon Tea",
            description: "Cokelat premium dengan susu steamed, manis dan creamy",
            price: "Rp23.000",
            image: "img/menu/non kopi/lemon tea.png"
        },
        {
            name: "Lychee Tea",
            description: "Susu steamed dengan ekstrak vanilla yang harum",
            price: "Rp22.000",
            image: "img/menu/non kopi/lychee tea.png"
        },
        {
            name: "Mango Yakult",
            description: "Teh hijau dengan susu steamed, segar dan menyehatkan",
            price: "Rp21.000",
            image: "img/menu/non kopi/mmango yakult.png"
        },
        {
            name: "Milkshake",
            description: "Teh hitam dengan susu dan gula aren",
            price: "Rp20.000",
            image: "img/menu/non kopi/milkshake.png"
        },
        {
            name: "Red Velvet",
            description: "Frappe dengan strawberry segar, manis dan menyegarkan",
            price: "Rp26.000",
            image: "img/menu/non kopi/red velvet.png"
        },
        {
            name: "Taro",
            description: "Frappe cokelat dengan whipped cream, creamy dan manis",
            price: "Rp25.000",
            image: "img/menu/non kopi/taro.png"
        },
        {
            name: "Tea",
            description: "Susu dengan ekstrak taro, unik dan creamy dengan rasa yang khas",
            price: "Rp23.000",
            image: "img/menu/non kopi/tea.png"
        },
        {
            name: "Thai Tea",
            description: "Teh dengan perasan lemon segar, menyegarkan dan menyehatkan",
            price: "Rp18.000",
            image: "img/menu/non kopi/thai tea.png"
        }
    ]
};

let currentCategory = 'coffee';
let currentProductIndex = 0;

// Initialize menu
document.addEventListener('DOMContentLoaded', function() {
    initializeMenu();
    setupCategoryNavigation();
    setupProductSlider();
});

function initializeMenu() {
    showCategory('coffee');
}

function showCategory(category) {
    currentCategory = category;
    currentProductIndex = 0;
    
    // Update active category in nav
    document.querySelectorAll('.nav-category').forEach(cat => {
        cat.classList.remove('active');
        if (cat.dataset.category === category) {
            cat.classList.add('active');
        }
    });
    
    // Show products for selected category
    showProduct(0);
}

function showProduct(index) {
    const products = menuData[currentCategory];
    if (!products || index < 0 || index >= products.length) return;
    
    currentProductIndex = index;
    const product = products[index];
    
    // Update product details
    document.getElementById('productCategory').textContent = currentCategory.toUpperCase();
    document.getElementById('productName').textContent = product.name;
    document.getElementById('productDescription').textContent = product.description;
    document.getElementById('productPrice').textContent = product.price;
    
    // Update product images
    const productImages = document.getElementById('productImages');
    productImages.innerHTML = '';
    
    products.forEach((p, i) => {
        const img = document.createElement('img');
        img.src = p.image;
        img.alt = p.name;
        img.classList.add('product-image');
        if (i === index) img.classList.add('active');
        productImages.appendChild(img);
    });
    
    // Update dots
    updateDots();
}

function updateDots() {
    const products = menuData[currentCategory];
    const dotsContainer = document.getElementById('sliderDots');
    dotsContainer.innerHTML = '';
    
    products.forEach((_, i) => {
        const dot = document.createElement('span');
        dot.classList.add('dot');
        if (i === currentProductIndex) dot.classList.add('active');
        dot.addEventListener('click', () => showProduct(i));
        dotsContainer.appendChild(dot);
    });
}

function setupCategoryNavigation() {
    document.querySelectorAll('.nav-category').forEach(category => {
        category.addEventListener('click', function() {
            const categoryName = this.dataset.category;
            showCategory(categoryName);
        });
    });
}

function setupProductSlider() {
    const prevBtn = document.getElementById('prevBtn');
    const nextBtn = document.getElementById('nextBtn');
    
    prevBtn.addEventListener('click', () => {
        const products = menuData[currentCategory];
        const newIndex = currentProductIndex > 0 ? currentProductIndex - 1 : products.length - 1;
        showProduct(newIndex);
    });
    
    nextBtn.addEventListener('click', () => {
        const products = menuData[currentCategory];
        const newIndex = currentProductIndex < products.length - 1 ? currentProductIndex + 1 : 0;
        showProduct(newIndex);
    });
}

