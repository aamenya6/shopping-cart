// Select elements based on your HTML structure
const plusButtons = document.querySelectorAll(".fa-plus-circle");
const minusButtons = document.querySelectorAll(".fa-minus-circle");
const deleteButtons = document.querySelectorAll(".fa-trash-alt");
const likeButtons = document.querySelectorAll(".fa-heart");
const totalPriceEl = document.querySelector(".total");

// Function to update total price
function updateTotal() {
  let total = 0;

  const products = document.querySelectorAll(".card-body .card");

  products.forEach((card) => {
    const priceText = card.querySelector(".unit-price").textContent;
    const price = parseFloat(priceText.replace("$", "").trim());

    const quantity = parseInt(card.querySelector(".quantity").textContent);

    total += price * quantity;
  });

  totalPriceEl.textContent = `${total} $`;
}

// Increase quantity
plusButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    const qtyEl = btn.parentElement.querySelector(".quantity");
    qtyEl.textContent = parseInt(qtyEl.textContent) + 1;
    updateTotal();
  });
});

// Decrease quantity
minusButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    const qtyEl = btn.parentElement.querySelector(".quantity");
    let qty = parseInt(qtyEl.textContent);

    if (qty > 0) {
      qtyEl.textContent = qty - 1;
      updateTotal();
    }
  });
});

// Delete product card
deleteButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    const cardBody = btn.closest(".card-body");
    cardBody.remove();
    updateTotal();
  });
});

// Like button toggle (heart becomes red)
likeButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    btn.classList.toggle("liked");
    btn.style.color = btn.classList.contains("liked") ? "red" : "black";
  });
});
