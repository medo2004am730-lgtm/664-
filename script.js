const filters = document.querySelectorAll("[data-filter]");

filters.forEach(button => {
    button.addEventListener("click", () => {
        filters.forEach(btn => {
            btn.classList.toggle("selected", btn === button);
            btn.setAttribute("aria-pressed", String(btn === button));
        });

        document.querySelectorAll("[data-category]").forEach(card => {
            card.hidden = button.dataset.filter !== "all" &&
                card.dataset.category !== button.dataset.filter;
        });
    });
});

const meals = {
    burger: ["برغر اللحم", 7000],
    pizza: ["بيتزا البندقية", 12000],
    shawarma: ["شاورما الدجاج", 5000],
    quzi: ["قوزي عراقي", 15000]
};

const form = document.getElementById("orderForm");

if (form) {
    const meal = document.getElementById("meal");
    const qty = document.getElementById("quantity");
    const receipt = document.getElementById("receipt");

    const chosen = new URLSearchParams(location.search).get("meal");

    if (Object.prototype.hasOwnProperty.call(meals, chosen)) {
        meal.value = chosen;
    }

    function update() {
        let price = meals[meal.value][1];
        let total = price * (qty.validity.valid ? Number(qty.value) : 0);

        document.getElementById("total").textContent =
            total.toLocaleString() + " د.ع";

        receipt.hidden = true;
    }

    form.addEventListener("input", update);
    form.addEventListener("change", update);

    form.addEventListener("submit", function(event) {
        event.preventDefault();

        let name = document.getElementById("customer").value;
        let address = document.getElementById("address").value;
        let phone = document.getElementById("phone").value;
        let method = document.getElementById("method").value;

        receipt.textContent =
            "تم إنشاء الطلب التجريبي بنجاح ✓" +
            "\nالاسم: " + name +
            "\nالعنوان: " + address +
            "\nالهاتف: " + phone +
            "\nالوجبة: " + meals[meal.value][0] +
            "\nالكمية: " + qty.value +
            "\nنوع الطلب: " + method +
            "\nالإجمالي: " + document.getElementById("total").textContent;

        receipt.hidden = false;
    });

    update();
}