
document.addEventListener("DOMContentLoaded", function () {

    const productType = document.getElementById("productType");
    const productDrawing = document.getElementById("productDrawing");
    const previewName = document.getElementById("previewName");
    const colorButtons = document.querySelectorAll(".color-option");
    const selectedColor = document.getElementById("selectedColor");
    const colorName = document.getElementById("colorName");
    const productValue = document.getElementById("productValue");

    // التأكد إن العناصر الأساسية موجودة
    const requiredElements = {
        productType,
        productDrawing,
        previewName,
        colorName
    };

    for (const [name, element] of Object.entries(requiredElements)) {
        if (!element) {
            console.error("العنصر غير موجود في HTML:", name);
            return;
        }
    }

    // رسومات المنتجات
    const drawings = {

        bag: `
            <path class="yarn" d="M65 115 Q65 100 85 100 H215 Q235 100 235 115 L245 250 Q245 270 225 270 H75 Q55 270 55 250 Z"/>
            <path class="yarn" d="M105 105 C105 35 195 35 195 105 L180 105 C180 55 120 55 120 105 Z"/>
            <path class="yarn-detail" d="M65 140 Q150 130 235 140 M62 165 Q150 155 238 165 M60 190 Q150 180 240 190 M58 215 Q150 205 242 215 M57 240 Q150 230 243 240"/>
        `,

        scarf: `
            <path class="yarn" d="M85 35 Q150 25 215 35 L205 235 Q150 250 95 235 Z"/>
            <path class="yarn-detail" d="M105 45 L110 225 M130 40 L135 235 M155 40 L155 240 M180 40 L175 235 M200 45 L195 225 M90 80 Q150 90 210 80 M88 115 Q150 125 208 115 M87 150 Q150 160 207 150 M90 185 Q150 195 205 185 M92 220 Q150 230 203 220"/>
            <path class="yarn" d="M95 235 L95 275 L105 275 L105 237 L120 240 L120 280 L130 280 L130 242 L150 244 L150 285 L160 285 L160 244 L180 240 L180 280 L190 280 L190 237 L205 235 L205 275 L215 275 L215 235 Z"/>
        `,

        gloves: `
            <path class="yarn" d="M90 255 L90 150 Q90 135 103 135 Q116 135 116 150 L116 95 Q116 80 129 80 Q142 80 142 95 L142 120 L142 65 Q142 50 155 50 Q168 50 168 65 L168 120 L168 85 Q168 70 181 70 Q194 70 194 85 L194 150 L210 130 Q222 115 235 128 Q245 140 235 155 L205 205 L205 255 Z"/>
            <path class="yarn-detail" d="M100 175 H195 M100 195 H195 M100 215 H195 M100 235 H195"/>
        `,

        case: `
            <path class="yarn" d="M105 75 Q150 45 195 75 L215 100 L215 235 Q215 250 200 250 H100 Q85 250 85 235 L85 100 Z"/>
            <path class="yarn" d="M105 75 Q150 45 195 75 L205 100 H95 Z"/>
            <path class="yarn-detail" d="M100 125 H200 M95 150 H205 M95 175 H205 M95 200 H205 M100 225 H200"/>
            <circle cx="150" cy="95" r="5" fill="#382820"/>
        `
    };

    const names = {
        bag: "شنطة كروشيه",
        scarf: "كوفية",
        gloves: "جوانتي",
        case: "كفر سماعة"
    };

    // اللون الافتراضي
    let currentColor = "#FFFFFF";
    let currentColorName = "أبيض";

    // تحديث المعاينة
    function updatePreview() {

        const selectedProduct = productType.value;

        if (!drawings[selectedProduct]) {
            console.error("نوع المنتج غير معروف:", selectedProduct);
            return;
        }

        productDrawing.innerHTML = drawings[selectedProduct];

        productDrawing.style.setProperty("--yarn-color", currentColor);

        previewName.textContent = names[selectedProduct];

        if (productValue) {
            productValue.value = names[selectedProduct];
        }

        if (selectedColor) {
            selectedColor.value = currentColorName;
        }

        colorName.textContent = currentColorName;
    }

    // تغيير نوع المنتج
    productType.addEventListener("change", updatePreview);

    // تغيير اللون
    colorButtons.forEach(button => {

        button.addEventListener("click", function () {

            colorButtons.forEach(btn => btn.classList.remove("selected"));

            this.classList.add("selected");

            currentColor = this.dataset.color;
            currentColorName = this.dataset.name;

            updatePreview();
        });

    });

    // تشغيل المعاينة أول ما الصفحة تفتح
    updatePreview();

});
