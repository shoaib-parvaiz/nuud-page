// Color Swatches Interactive Switching Logic
document.addEventListener("DOMContentLoaded", () => {
    const swatches = document.querySelectorAll(".swatch");
    const variantImage = document.getElementById("variantImage");
    const colorBadge = document.getElementById("colorBadge");
    const colorName = document.getElementById("colorName");

    swatches.forEach(swatch => {
        swatch.addEventListener("click", () => {
            swatches.forEach(s => s.classList.remove("active"));
            swatch.classList.add("active");

            const name = swatch.getAttribute("data-name");
            const imgUrl = swatch.getAttribute("data-img");

            if (variantImage) variantImage.src = imgUrl;
            if (colorBadge) colorBadge.textContent = name;
            if (colorName) colorName.textContent = name;
        });
    });

    // Cart Drawer Toggle Logic
    const cartBtn = document.getElementById("cartBtn");
    const cartDrawer = document.getElementById("cartDrawer");
    const cartOverlay = document.getElementById("cartOverlay");
    const closeCart = document.getElementById("closeCart");

    if (cartBtn && cartDrawer && cartOverlay && closeCart) {
        cartBtn.addEventListener("click", (e) => {
            e.preventDefault();
            cartDrawer.classList.add("open");
            cartOverlay.classList.add("show");
        });

        closeCart.addEventListener("click", () => {
            cartDrawer.classList.remove("open");
            cartOverlay.classList.remove("show");
        });

        cartOverlay.addEventListener("click", () => {
            cartDrawer.classList.remove("open");
            cartOverlay.classList.remove("show");
        });
    }

    // Countdown Timer Logic
    let totalSeconds = (9 * 3600) + (47 * 60) + 28;
    const countdownEl = document.getElementById("countdown");

    setInterval(() => {
        if (totalSeconds <= 0) return;
        totalSeconds--;

        let h = Math.floor(totalSeconds / 3600);
        let m = Math.floor((totalSeconds % 3600) / 60);
        let s = totalSeconds % 60;

        h = h < 10 ? "0" + h : h;
        m = m < 10 ? "0" + m : m;
        s = s < 10 ? "0" + s : s;

        if (countdownEl) {
            countdownEl.textContent = `${h}:${m}:${s}`;
        }
    }, 1000);
});