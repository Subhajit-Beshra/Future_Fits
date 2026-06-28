import { auth } from "../firebase.js";

const params = new URLSearchParams(window.location.search);
const productId = params.get("id");

async function loadProduct() {
    try {
        const response = await fetch(`https://dummyjson.com/products/${productId}`);

        if (!response.ok) {
            throw new Error("Failed to fetch product details.");
        }

        const product = await response.json();

        const productInfo = document.querySelector(".product-information");

        productInfo.innerHTML = `
        <div class="product-details">
            <div class="heading">
                <h1>Product Details</h1>
            </div>

            <div class="product-box">
                <div class="product-image">
                    <img src="${product.thumbnail}" alt="${product.title}" loading="lazy"/>
                </div>

                <div class="product-info">
                    <h2>${product.title}</h2>
                    <h3><span>Price: </span>$${product.price}</h3>

                    <p>
                        ${product.rating}
                        <svg xmlns="http://www.w3.org/2000/svg"
                             width="20"
                             height="20"
                             viewBox="0 0 24 24"
                             fill="#FFD700"
                             style="display:inline;vertical-align:middle;">
                            <path d="M12 2l3.09 6.26L22 9.27l-5 4.87
                            1.18 6.88L12 17.77l-6.18 3.25L7
                            14.14 2 9.27l6.91-1.01L12 2z"/>
                        </svg>
                    </p>

                    <p>${product.availabilityStatus}</p>

                    <div class="product-options">

                        <select id="size" name="size">
                            <option value="S">Small</option>
                            <option value="M">Medium</option>
                            <option value="L">Large</option>
                            <option value="XL">X-Large</option>
                        </select>

                        <select id="quantity" name="quantity">
                            <option value="1">1</option>
                            <option value="2">2</option>
                        </select>

                    </div>

                </div>
            </div>
        </div>

        <div class="price-details">

            <div class="heading">
                <h1>Price Details</h1>
            </div>

            <div class="price-box">

                <div class="price-info-1">
                    <p><span>Product Price: </span>$${product.price}</p>
                    <p><span>Shipping: </span>$5.00</p>
                    <p><span>Discount: </span>${product.discountPercentage}%</p>

                    <p>
                        <span>Total: </span>
                        $${(
                            product.price *
                            (1 - product.discountPercentage / 100) +
                            5
                        ).toFixed(2)}
                    </p>
                </div>

                <div class="price-info-2">
                    <button class="checkout-button">
                        Proceed to Checkout
                    </button>
                </div>

            </div>

        </div>
        `;

        const checkoutButton = document.querySelector(".checkout-button");

        checkoutButton.addEventListener("click", () => {

            if (auth.currentUser) {

                console.log("User authenticated.");
                window.location.href = `../Shipping/Shipping.html?id=${productId}`;

            } else {

                console.log("User not authenticated.");

                localStorage.setItem(
                    "redirectAfterLogin",
                    `../Shipping/Shipping.html?id=${productId}`
                );

                const toast = document.querySelector(".toast");

                toast.style.display = "block";

                setTimeout(() => {
                    toast.classList.add("show");
                }, 10);
            }
        });

    } catch (error) {

        console.error(error);

        document.querySelector(".product-information").innerHTML =
            `<p>Failed to load product details 😢</p>`;
    }
}

loadProduct();

const loginButton = document.querySelector(".login-btn");

loginButton.addEventListener("click", () => {

    console.log("Redirecting to sign-in page...");
    window.location.href = "../auth/Sign-in.html";

});

const cancelButton = document.querySelector(".cancel-btn");

cancelButton.addEventListener("click", cancelToast);

function cancelToast() {

    const toast = document.querySelector(".toast");

    toast.classList.remove("show");

    toast.style.display = "none";
}