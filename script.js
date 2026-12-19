document.addEventListener("DOMContentLoaded", function () {

    // MOBILE MENU

    const menuToggle = document.getElementById("menuToggle");
    const navbar = document.getElementById("navbar");

    if (menuToggle && navbar) {
        menuToggle.addEventListener("click", function () {
            navbar.classList.toggle("show");

            menuToggle.textContent =
                navbar.classList.contains("show") ? "✕" : "☰";
        });
    }


    // SHOPPING CART

    let cart = [];

    const cartButton = document.getElementById("cartButton");
    const cartDrawer = document.getElementById("cartDrawer");
    const cartOverlay = document.getElementById("cartOverlay");
    const closeCart = document.getElementById("closeCart");


    // TOAST MESSAGE

    function showToast(message) {
        const toast = document.getElementById("toast");

        if (!toast) return;

        toast.textContent = message;
        toast.classList.add("show");

        setTimeout(() => {
            toast.classList.remove("show");
        }, 2500);
    }


    // OPEN AND CLOSE SHOPPING BAG

    function openCart() {
        if (!cartDrawer || !cartOverlay) return;

        cartDrawer.classList.add("open");
        cartOverlay.classList.add("show");
    }

    function closeCartDrawer() {
        if (!cartDrawer || !cartOverlay) return;

        cartDrawer.classList.remove("open");
        cartOverlay.classList.remove("show");
    }

    if (cartButton) {
        cartButton.addEventListener("click", openCart);
    }

    if (closeCart) {
        closeCart.addEventListener("click", closeCartDrawer);
    }

    if (cartOverlay) {
        cartOverlay.addEventListener("click", closeCartDrawer);
    }


    // UPDATE SHOPPING CART

    function updateCart() {

        const cartCount = document.getElementById("cartCount");
        const cartItems = document.getElementById("cartItems");
        const cartTotal = document.getElementById("cartTotal");

        if (!cartCount || !cartItems || !cartTotal) return;

        cartCount.textContent = cart.reduce(
            (sum, item) => sum + item.quantity, 0
        );

        let total = 0;

        if (cart.length === 0) {

            cartItems.innerHTML = "<p>Your bag is currently empty.</p>";

        } else {

            cartItems.innerHTML = "";

            cart.forEach((item, index) => {

                total += item.price * item.quantity;

                cartItems.innerHTML += `
                    <div class="cart-item">

                        <div>
                            <strong>${item.name}</strong>
                            <p>₹${item.price} × ${item.quantity}</p>
                        </div>

                        <button data-remove="${index}">
                            Remove
                        </button>

                    </div>
                `;

            });

        }

        cartTotal.textContent = "₹" + total;
    }


    // PRODUCT PACK SIZE AND PRICE SELECTION

    document.querySelectorAll(".product-card").forEach(card => {

        const packSelect = card.querySelector(".pack-select");
        const productPrice = card.querySelector(".product-price");
        const addButton = card.querySelector(".add-cart");

        if (!packSelect || !productPrice || !addButton) return;


        // UPDATE PRICE WHEN BOTTLE SIZE CHANGES

        packSelect.addEventListener("change", function () {

            const selectedPrice = Number(this.value);

            productPrice.textContent = "₹" + selectedPrice;

            addButton.dataset.price = selectedPrice;

        });


        // ADD SELECTED PRODUCT TO SHOPPING BAG

        addButton.addEventListener("click", function () {

            const price = Number(packSelect.value);

            const packSize = packSelect.options[
                packSelect.selectedIndex
            ].text.split(" - ")[0];

            const name = this.dataset.name + " (" + packSize + ")";


            const existing = cart.find(item =>
                item.name === name && item.price === price
            );

            if (existing) {

                existing.quantity++;

            } else {

                cart.push({
                    name: name,
                    price: price,
                    quantity: 1
                });

            }

            updateCart();

            showToast(name + " added to your bag!");

        });

    });


    // REMOVE ITEMS FROM SHOPPING BAG

    const cartItemsContainer = document.getElementById("cartItems");

    if (cartItemsContainer) {

        cartItemsContainer.addEventListener("click", function (event) {

            const index = event.target.dataset.remove;

            if (index !== undefined) {

                cart.splice(Number(index), 1);

                updateCart();

            }

        });

    }


    // CHECKOUT BUTTON

    const checkout = document.getElementById("checkout");

    if (checkout) {

        checkout.addEventListener("click", function () {

            if (cart.length === 0) {

                showToast("Your shopping bag is empty!");

            } else {

                showToast("Demo checkout. No payment is collected.");

            }

        });

    }


    // SUBSCRIPTION CALCULATOR

    const pack = document.getElementById("pack");
    const bottleSize = document.getElementById("bottleSize");
    const quantity = document.getElementById("quantity");

    const months = document.getElementById("months");
    const monthValue = document.getElementById("monthValue");

    const totalPrice = document.getElementById("totalPrice");
    const addPlan = document.getElementById("addPlan");


    // CALCULATE SUBSCRIPTION COST

    function calculateSubscription() {

        if (
            !pack ||
            !bottleSize ||
            !quantity ||
            !months ||
            !monthValue ||
            !totalPrice
        ) return;

        const productPrice = Number(pack.value);

        const selectedSize = Number(bottleSize.value);

        const bottleQuantity = Math.max(
            1,
            Number(quantity.value) || 1
        );

        const duration = Number(months.value);


        // PRICES FOR 30 TABLET BOTTLES

        const thirtyTabletPrices = {
            299: 549,
            349: 649,
            399: 749
        };


        // SELECT PRICE BASED ON BOTTLE SIZE

        let bottlePrice;

        if (selectedSize === 1) {

            bottlePrice = productPrice;

        } else {

            bottlePrice = thirtyTabletPrices[productPrice];

        }


        // CALCULATE ESTIMATED TOTAL

        const total =
            bottlePrice * bottleQuantity * duration;


        // DISPLAY UPDATED VALUES

        monthValue.textContent = duration;

        totalPrice.textContent =
            "₹" + total.toLocaleString("en-IN");

    }


    // UPDATE CALCULATION WHEN OPTIONS CHANGE

    if (pack) {

        pack.addEventListener("change", calculateSubscription);

    }

    if (bottleSize) {

        bottleSize.addEventListener("change", calculateSubscription);

    }

    if (quantity) {

        quantity.addEventListener("input", calculateSubscription);

    }

    if (months) {

        months.addEventListener("input", calculateSubscription);

    }


    // CALCULATE SUBSCRIPTION BUTTON

    if (addPlan) {

        addPlan.addEventListener("click", function () {

            calculateSubscription();

            showToast("Subscription cost calculated successfully!");

        });

    }


    // INITIAL CALCULATION

    calculateSubscription();


    // FIND YOUR FIT QUIZ

    const quizSteps = document.querySelectorAll(".quiz-step");
    const progressBar = document.getElementById("progressBar");
    const quizResult = document.getElementById("quizResult");

    let currentStep = 0;
    let answers = [];


    function showStep(step) {

        quizSteps.forEach(item => item.classList.remove("active"));

        if (quizSteps[step]) {

            quizSteps[step].classList.add("active");

        }

        if (progressBar) {

            progressBar.style.width = ((step + 1) / 3) * 100 + "%";

        }

    }


    function finishQuiz() {

        if (!quizResult) return;

        quizSteps.forEach(item => item.classList.remove("active"));

        let recommendation = "INTRA / MOVE";

        let description =
            "Explore a hydration option for your activity routine.";


        if (answers[2] === "Before") {

            recommendation = "PRE / START";

            description =
                "Explore our before-activity product category.";

        } else if (answers[2] === "During") {

            recommendation = "INTRA / MOVE";

            description =
                "Explore our during-activity product category.";

        } else if (answers[2] === "After") {

            recommendation = "RECOVERY / RESET";

            description =
                "Explore our after-activity product category.";

        }


        document.getElementById("resultTitle").textContent =
            recommendation;

        document.getElementById("resultDescription").textContent =
            description;

        quizResult.classList.add("show");

        if (progressBar) {

            progressBar.style.width = "100%";

        }

    }


    document.querySelectorAll(".answer").forEach(button => {

        button.addEventListener("click", function () {

            answers[currentStep] = this.dataset.value;

            if (currentStep < 2) {

                currentStep++;

                showStep(currentStep);

            } else {

                finishQuiz();

            }

        });

    });


    // QUIZ NAVIGATION BUTTONS

    const backOne = document.getElementById("backOne");
    const backTwo = document.getElementById("backTwo");
    const restartQuiz = document.getElementById("restartQuiz");


    if (backOne) {

        backOne.addEventListener("click", function () {

            currentStep = 0;

            showStep(currentStep);

        });

    }


    if (backTwo) {

        backTwo.addEventListener("click", function () {

            currentStep = 1;

            showStep(currentStep);

        });

    }


    if (restartQuiz) {

        restartQuiz.addEventListener("click", function () {

            currentStep = 0;

            answers = [];

            quizResult.classList.remove("show");

            showStep(0);

        });

    }


    // CONTACT FORM

    const contactForm = document.getElementById("contactForm");

    if (contactForm) {

        contactForm.addEventListener("submit", function (event) {

            event.preventDefault();

            document.getElementById("formMessage").textContent =
                "Thank you! Your message has been received in this demo.";

            contactForm.reset();

        });

    }

});