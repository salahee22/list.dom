
document.addEventListener('DOMContentLoaded', () => {
 
 
  //  Selecting product 
 
  const cards = document.querySelectorAll('.list-products .card-body');
  let totalPrice = 0;
 
  //  total price 
  const totalDisplay = document.querySelector('.total');
 

  function updateTotal() {
    totalDisplay.textContent = totalPrice + ' $';
  }
 
 
  cards.forEach((cardWrapper) => {
 
    // Selecting elements 
    const plusBtn    = cardWrapper.querySelector('.fa-plus-circle');
    const minusBtn   = cardWrapper.querySelector('.fa-minus-circle');
    const quantityEl = cardWrapper.querySelector('.quantity');
    const trashBtn   = cardWrapper.querySelector('.fa-trash-alt');
    const heartBtn   = cardWrapper.querySelector('.fa-heart');
    const unitPriceEl = cardWrapper.querySelector('.unit-price');
 
    
    const unitPrice = parseInt(unitPriceEl.textContent);
 
   
    let quantity = 0;
 
   
    plusBtn.addEventListener('click', () => {
      quantity++;
      quantityEl.textContent = quantity;
      totalPrice += unitPrice;
      updateTotal();
    });
 
   
    minusBtn.addEventListener('click', () => {
      if (quantity > 0) {
        quantity--;
        quantityEl.textContent = quantity;
        totalPrice -= unitPrice;
        updateTotal();
      }
    });
 
  
    trashBtn.addEventListener('click', () => {
      
      totalPrice -= unitPrice * quantity;
      if (totalPrice < 0) totalPrice = 0;
      updateTotal();
 
      
      cardWrapper.remove();
    });
 
    //favouris
    
   
    heartBtn.addEventListener('click', () => {
     
      if (heartBtn.style.color === 'red') {
        heartBtn.style.color = 'black';
      } else {
        heartBtn.style.color = 'red';
      }
    });
 
  });
 
});