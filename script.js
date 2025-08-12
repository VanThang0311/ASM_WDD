document.addEventListener('DOMContentLoaded', () => {
    const products = [
        {
            id: 1,
            name: 'Áo phông Unisex',
            price: 25.00,
            image: "image/aophong.jpg"
        },
        {
            id: 2,
            name: 'Quần Jeans xanh',
            price: 55.00,
            image: "image/Quần Jeans xanh.webp"
        },
        {
            id: 3,
            name: 'Váy maxi hoa',
            price: 45.00,
            image: "image/Váy maxi hoa.webp"
        },
        {
            id: 4,
            name: 'Áo khoác bomber',
            price: 70.00,
            image: "image/OIP.webp"
        },
    ];

    const productsContainer = document.querySelector('.products-container');
    const cartItemsContainer = document.querySelector('.cart-items-container');
    const subtotalSpan = document.getElementById('subtotal');
    const totalSpan = document.getElementById('total');
    const checkoutBtn = document.querySelector('.checkout-btn');

    let cart = JSON.parse(localStorage.getItem('cart')) || [];

    const paymentModal = document.getElementById('paymentModal');
    const closeModalBtn = document.querySelector('.close-btn');
    const cashPaymentBtn = document.getElementById('cashPaymentBtn');
    const transferPaymentBtn = document.getElementById('transferPaymentBtn');

    // Các phần tử cho giao diện người dùng
    const userIconLink = document.getElementById('userIconLink');
    const userProfileCard = document.getElementById('userProfileCard');
    const profileName = document.getElementById('profileName');
    const profileEmail = document.getElementById('profileEmail');
    const logoutBtn = document.getElementById('logoutBtn');
    const currentUser = JSON.parse(localStorage.getItem('currentUser'));

    // Cập nhật giao diện người dùng
    if (userIconLink) {
        if (currentUser) {
            // Nếu đã đăng nhập, chuyển hướng đến trang profile.html
            userIconLink.href = "profile.html"; 
        } else {
            // Nếu chưa đăng nhập, giữ nguyên link đến trang đăng nhập
            userIconLink.href = "login.html"; 
        }
    }

    if (logoutBtn) {
        logoutBtn.addEventListener('click', () => {
            localStorage.removeItem('currentUser');
            alert('Bạn đã đăng xuất thành công!');
            window.location.href = 'index.html';
        });
    }

    function renderProducts() {
        if (!productsContainer) return;

        productsContainer.innerHTML = '';
        products.forEach(product => {
            const productCard = document.createElement('div');
            productCard.classList.add('product-card');
            productCard.innerHTML = `
                <img src="${product.image}" alt="${product.name}">
                <div class="product-info">
                    <h3>${product.name}</h3>
                    <p>$${product.price.toFixed(2)}</p>
                    <button class="add-to-cart-btn" data-id="${product.id}">Thêm vào giỏ hàng</button>
                </div>
            `;
            productsContainer.appendChild(productCard);
        });

        document.querySelectorAll('.add-to-cart-btn').forEach(button => {
            button.addEventListener('click', (e) => {
                const productId = parseInt(e.target.dataset.id);
                addToCart(productId);
            });
        });
    }

    function addToCart(productId) {
        const product = products.find(p => p.id === productId);
        const cartItem = cart.find(item => item.id === productId);

        if (cartItem) {
            cartItem.quantity++;
        } else {
            cart.push({ ...product, quantity: 1 });
        }
        
        localStorage.setItem('cart', JSON.stringify(cart));
        alert(`${product.name} đã được thêm vào giỏ hàng!`);
        updateCartTotal();
    }

    function renderCart() {
        if (!cartItemsContainer) return;

        cartItemsContainer.innerHTML = '';
        if (cart.length === 0) {
            cartItemsContainer.innerHTML = '<p>Giỏ hàng của bạn đang trống.</p>';
            return;
        }
        
        cart.forEach(item => {
            const cartItemDiv = document.createElement('div');
            cartItemDiv.classList.add('cart-item');
            cartItemDiv.innerHTML = `
                <img src="${item.image}" alt="${item.name}">
                <div class="cart-item-details">
                    <h4>${item.name}</h4>
                    <p>$${item.price.toFixed(2)}</p>
                </div>
                <div class="cart-quantity">
                    <button class="decrease-btn" data-id="${item.id}">-</button>
                    <input type="number" value="${item.quantity}" min="1" readonly>
                    <button class="increase-btn" data-id="${item.id}">+</button>
                </div>
                <button class="remove-btn" data-id="${item.id}"><i class="fas fa-trash-alt"></i></button>
            `;
            cartItemsContainer.appendChild(cartItemDiv);
        });

        document.querySelectorAll('.increase-btn').forEach(button => {
            button.addEventListener('click', (e) => {
                const productId = parseInt(e.target.dataset.id);
                const item = cart.find(i => i.id === productId);
                item.quantity++;
                localStorage.setItem('cart', JSON.stringify(cart));
                renderCart();
            });
        });

        document.querySelectorAll('.decrease-btn').forEach(button => {
            button.addEventListener('click', (e) => {
                const productId = parseInt(e.target.dataset.id);
                const item = cart.find(i => i.id === productId);
                if (item.quantity > 1) {
                    item.quantity--;
                    localStorage.setItem('cart', JSON.stringify(cart));
                    renderCart();
                }
            });
        });

        document.querySelectorAll('.remove-btn').forEach(button => {
            button.addEventListener('click', (e) => {
                const productId = parseInt(e.target.dataset.id);
                cart = cart.filter(item => item.id !== productId);
                localStorage.setItem('cart', JSON.stringify(cart));
                renderCart();
            });
        });

        updateCartTotal();
    }

    function updateCartTotal() {
        if (!subtotalSpan || !totalSpan) return;

        const subtotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
        const shipping = 5.00;
        const total = subtotal + shipping;

        subtotalSpan.textContent = `$${subtotal.toFixed(2)}`;
        totalSpan.textContent = `$${total.toFixed(2)}`;
    }

    if (checkoutBtn) {
        checkoutBtn.addEventListener('click', () => {
            if (cart.length === 0) {
                alert('Giỏ hàng của bạn đang trống!');
                return;
            }
            paymentModal.style.display = 'block';
        });
    }

    if (closeModalBtn) {
        closeModalBtn.addEventListener('click', () => {
            paymentModal.style.display = 'none';
        });
    }

    window.addEventListener('click', (event) => {
        if (event.target === paymentModal) {
            paymentModal.style.display = 'none';
        }
    });

    const handlePaymentSuccess = () => {
        paymentModal.style.display = 'none';
        alert('Thanh toán thành công! Cảm ơn quý khách đã mua hàng.');
        cart = [];
        localStorage.setItem('cart', JSON.stringify(cart));
        renderCart();
        window.location.href = 'index.html';
    };

    if (cashPaymentBtn) {
        cashPaymentBtn.addEventListener('click', handlePaymentSuccess);
    }

    if (transferPaymentBtn) {
        transferPaymentBtn.addEventListener('click', handlePaymentSuccess);
    }

    if (document.querySelector('.product-grid') || document.querySelector('.product-listing')) {
        renderProducts();
    }
    if (document.querySelector('.cart-section')) {
        renderCart();
    }

    const loginFormContainer = document.getElementById('login-form');
    const registerFormContainer = document.getElementById('register-form');

    if (loginFormContainer && registerFormContainer) {
        window.showRegisterForm = function() {
            loginFormContainer.style.display = 'none';
            registerFormContainer.style.display = 'block';
        };

        window.showLoginForm = function() {
            loginFormContainer.style.display = 'block';
            registerFormContainer.style.display = 'none';
        };

        window.handleRegister = function(event) {
            event.preventDefault();
            const name = document.getElementById('register-name').value;
            const email = document.getElementById('register-email').value;
            const password = document.getElementById('register-password').value;
            const confirmPassword = document.getElementById('register-confirm-password').value;

            if (password !== confirmPassword) {
                alert('Mật khẩu xác nhận không khớp!');
                return;
            }

            const users = JSON.parse(localStorage.getItem('users')) || [];
            const userExists = users.some(user => user.email === email);

            if (userExists) {
                alert('Email đã được đăng ký!');
            } else {
                const newUser = { name, email, password };
                users.push(newUser);
                localStorage.setItem('users', JSON.stringify(users));
                alert('Đăng ký thành công! Vui lòng đăng nhập.');
                showLoginForm();
            }
        };

        window.handleLogin = function(event) {
            event.preventDefault();
            const email = document.getElementById('login-email').value;
            const password = document.getElementById('login-password').value;

            const users = JSON.parse(localStorage.getItem('users')) || [];
            const user = users.find(u => u.email === email && u.password === password);

            if (user) {
                alert('Đăng nhập thành công!');
                localStorage.setItem('currentUser', JSON.stringify(user));
                window.location.href = 'index.html';
            } else {
                alert('Email hoặc mật khẩu không đúng!');
            }
        };
    }
});