let all = document.querySelector('.pro');
let cartModal = document.getElementById('cartModal');
let cartBtn = document.getElementById('cartBtn');
let closeCart = document.getElementById('closeCart');
let cartItemsList = document.getElementById('cartItems');
let cartTotal = document.getElementById('cartTotal');
let cartCountEl = document.getElementById('cartCount');
let favCountEl = document.getElementById('favCount');

let favModal = document.getElementById('favModal');
let closeFav = document.getElementById('closeFav');
let favItemsList = document.getElementById('favItems');
let favBtn = document.getElementById('favBtn');

let cart = [];
let fav = [];

let catalogToggle = document.getElementById('catalogToggle');
let catalogMenu = document.getElementById('catalogMenu');

catalogToggle.addEventListener('click', () => {
    catalogMenu.classList.toggle('active'); 
});


function createCourse(el, index) {
    return `
        <div class="pro-card">
            <img src="${el.img}" class="pro-img" />
            <p class="pro-title">${el.title}</p>
            <span class="pro-price">${el.price} сом</span>
            <span class="pro-gramm">${el.gramm} гр</span>
            <button class="pro-btn" data-index="${index}">В корзину</button>
            <button class="fav-btn" data-index="${index}">Избранное</button>
        </div>
    `;
}

function renderCourse(products) {
    let items = products.map((el, index) => createCourse(el, index));  
    all.innerHTML = items.join(''); 
}

all.addEventListener('click', (event) => {
    if (event.target.classList.contains('pro-btn')) {
        const index = event.target.getAttribute('data-index');
        const currentList = document.querySelectorAll('.pro-card');
        const title = currentList[index].querySelector('.pro-title').textContent.trim();
        const product = myProduct.find(item => item.title === title);
        addToCart(product);
    }

    if (event.target.classList.contains('fav-btn')) {
        const index = event.target.getAttribute('data-index');
        const currentList = document.querySelectorAll('.pro-card');
        const title = currentList[index].querySelector('.pro-title').textContent.trim();
        const product = myProduct.find(item => item.title === title);
        addToFav(product);
    }
});

catalogMenu.addEventListener('click', (event) => {
    if (event.target.tagName === 'LI') {
        let selectedCategory = event.target.getAttribute('data-category');

        if (selectedCategory === 'Бардыгы') {
            renderCourse(myProduct); 
        } else {
            let filtered = myProduct.filter(product => product.category === selectedCategory);
            renderCourse(filtered);
        }

        catalogMenu.classList.remove('active');
    }
});

function addToCart(product) {
    cart.push(product);
    updateCartUI();
}

function updateCartUI() {
    cartItemsList.innerHTML = '';
    let total = 0;

    cart.forEach((item, index) => {
        total += item.price;

        let li = document.createElement('li');
        li.classList.add('cart-item');
        li.innerHTML = `
            <p>${item.title} - ${item.price} сом</p>
            <button class="cart-btn" data-index="${index}">Удалить</button>
        `;

        li.querySelector('button').addEventListener('click', () => {
            removeFromCart(index);
        });

        cartItemsList.appendChild(li);
    });

    cartCountEl.textContent = cart.length;
    cartTotal.textContent = `Итого: ${total} сом`;
}

function removeFromCart(index) {
    cart.splice(index, 1);
    updateCartUI();
}

cartBtn.addEventListener('click', () => {
    cartModal.style.display = 'block';
});
closeCart.addEventListener('click', () => {
    cartModal.style.display = 'none';
});



function addToFav(product) {
    if (!fav.find(item => item.title === product.title)) {
        fav.push(product);
        updateFavUI();
    }
}

function updateFavUI() {
    favItemsList.innerHTML = '';

    fav.forEach((item, index) => {
        let li = document.createElement('li');
        li.innerHTML = `
            <img src="${item.img}" style="width: 60px; height: auto; margin-right: 15px;" />
            <span>${item.title} - ${item.price} сом</span>
            <button class="cart-btn" onclick="removeFromFav(${index})">Удалить</button>
`;
        favItemsList.appendChild(li);
    });

    favCountEl.textContent = fav.length;
}

function removeFromFav(index) {
    fav.splice(index, 1);
    updateFavUI();
}

favBtn.addEventListener('click', () => {
    favModal.style.display = 'block';
});
closeFav.addEventListener('click', () => {
    favModal.style.display = 'none';
});

renderCourse(myProduct);
