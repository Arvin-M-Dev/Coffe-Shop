
const toggleThemeBtns = document.querySelectorAll('.toggle-theme')

// navbar
const shopSubmenuBtn = document.getElementById('shop-submenu-btn')
const shopSubmenu = document.querySelector('.shopSubmenu')
const navMenu = document.getElementById('nav-menu');
const navIcon = document.getElementById('nav-icon');
const navMenuXBtn = document.getElementById('nav-menu-x-btn');

// cart
const cart = document.getElementById('cart');
const cartIcon = document.getElementById('cart-icon');
const cartXBtn = document.getElementById('cart-x-btn');

// overlay
const overlay = document.querySelector('.overlay')

// custom functions
function switchThemeToggle() {
    document.documentElement.classList.toggle('dark');
    localStorage.setItem('theme', document.documentElement.classList.contains('dark') ? 'dark' : 'light');
}

function shopSubmenuHandler (e) {
    const btn = e.currentTarget;
    btn.parentElement.classList.toggle('text-orange-300');
    btn.classList.toggle("-rotate-90");
    shopSubmenu.classList.toggle('shopSubmenu--open');
}

function openNav() {
    navMenu.classList.remove('-right-64');
    navMenu.classList.add('right-0');
    overlay.classList.add('overlay--open');
}

function closeNav () {
    navMenu.classList.add('-right-64');
    navMenu.classList.remove('right-0');
    overlay.classList.remove('overlay--open')
}

function openCart() {
    cart.classList.remove('-left-64');
    cart.classList.add('left-0');
    overlay.classList.add('overlay--open');
}

function closeCart () {
    cart.classList.add('-left-64');
    cart.classList.remove('left-0');
    overlay.classList.remove('overlay--open')
}

function loadTheme() {
    const theme = localStorage.getItem('theme')
    if (theme === 'dark') {
        document.documentElement.classList.add('dark');
    }
}

loadTheme()

toggleThemeBtns.forEach(btn => btn.addEventListener("click", switchThemeToggle))

shopSubmenuBtn.addEventListener('click', e => shopSubmenuHandler(e))

// nav
navIcon.addEventListener('click', openNav)
navMenuXBtn.addEventListener('click', closeNav)
overlay.addEventListener('click', closeNav)

// cart
cartIcon.addEventListener('click', openCart)
cartXBtn.addEventListener('click', closeCart)
overlay.addEventListener('click', closeCart)



