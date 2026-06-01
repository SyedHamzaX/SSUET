const cartCount = document.getElementById('cart-count');
const orderButton = document.getElementById('order-button');
const items = document.querySelectorAll('.menu-item');
let quantity = 0;

items.forEach(item => {
  const button = item.querySelector('button');
  button.addEventListener('click', () => {
    quantity += 1;
    cartCount.textContent = quantity;
    orderButton.textContent = quantity > 0 ? `Order now (${quantity})` : 'Order now';
    item.classList.add('added');
    setTimeout(() => item.classList.remove('added'), 400);
  });
});

const searchForm = document.getElementById('search-form');
searchForm.addEventListener('submit', event => {
  event.preventDefault();
  const location = document.getElementById('location').value.trim();
  const food = document.getElementById('food-type').value;
  if (!location) {
    alert('Please enter your delivery area.');
    return;
  }
  alert(`Searching ${food} near ${location}...`);
});
