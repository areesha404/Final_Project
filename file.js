document.addEventListener("DOMContentLoaded", () => {

    /* =========================
       ADD TO CART (LOCAL STORAGE)
    ========================== */

    let cartButtons = document.querySelectorAll(".product-card button");

    cartButtons.forEach(button => {
        button.addEventListener("click", function () {

            let card = this.parentElement;
            let name = card.querySelector("h3").innerText;
            let price = card.querySelector("p").innerText;

            let cart = JSON.parse(localStorage.getItem("cart")) || [];

            cart.push({
                name: name,
                price: price
            });

            localStorage.setItem("cart", JSON.stringify(cart));

            alert("Added to cart!");
        });
    });

    /* =========================
       WHATSAPP ORDER
    ========================== */

    let whatsappButtons = document.querySelectorAll(".product-card a");

    whatsappButtons.forEach(btn => {
        btn.addEventListener("click", function (e) {
            e.preventDefault();

            let card = this.parentElement;
            let name = card.querySelector("h3").innerText;
            let price = card.querySelector("p").innerText;

            let phone = "923172163837"; // replace with clients phone number

            let message =
                `Hello, I want to order:\n` +
                `Product: ${name}\n` +
                `Price: ${price}`;

            let url =
                `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;

            window.open(url, "_blank");
        });
    });

});