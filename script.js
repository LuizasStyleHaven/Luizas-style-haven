const whatsappNumber = "260974524328";

const orderButtons = document.querySelectorAll(".order-button");

orderButtons.forEach(function (button) {
  button.addEventListener("click", function () {
    const product = button.dataset.product;

    const message = `Hello LSH! I am interested in: ${product}. Please provide more information and the price.`;

    const whatsappLink = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;

    window.open(whatsappLink, "_blank");
  });
});