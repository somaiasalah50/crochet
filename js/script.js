
// Welcome Message
console.log("Welcome to Rawnaq Website!");

// Back to Top Button
const backToTop = document.getElementById("backToTop");

if (backToTop) {
    window.addEventListener("scroll", function () {
        if (window.scrollY > 300) {
            backToTop.style.display = "block";
        } else {
            backToTop.style.display = "none";
        }
    });

    backToTop.addEventListener("click", function () {
        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });
    });
}

// Order Form Validation
const orderForm = document.querySelector(".order-form");

if (orderForm) {
    orderForm.addEventListener("submit", function (event) {
        const phone = document.querySelector("#phone");

        if (phone && phone.value.trim().length < 10) {
            event.preventDefault();
            alert("من فضلك أدخلي رقم هاتف صحيح.");
        }
    });
}


// Available Materials
function updateMaterials() {

    const categoryFilter = document.getElementById("categoryFilter");
    const materialFilter = document.getElementById("materialFilter");

    if (!categoryFilter || !materialFilter) return;

    const category = categoryFilter.value;

    const materials = {
        all: ["كليم", "مكرمية قطن", "صوف", "سلسلة"],
        "شنط": ["كليم", "مكرمية قطن", "سلسلة"],
        "ملابس": ["صوف"],
        "منظمات": ["مكرمية قطن", "كليم"],
        "إكسسوارات": ["كليم", "صوف"]
    };

    materialFilter.innerHTML = "";

    const allOption = document.createElement("option");
    allOption.value = "all";
    allOption.textContent = "كل الخامات";
    materialFilter.appendChild(allOption);

    (materials[category] || materials.all).forEach(function(material) {
        const option = document.createElement("option");
        option.value = material;
        option.textContent = material;
        materialFilter.appendChild(option);
    });
}


// Filter Designs
function filterDesigns(scrollToResults = false) {

    const searchInput = document.getElementById("designSearch");
    const materialFilter = document.getElementById("materialFilter");
    const categoryFilter = document.getElementById("categoryFilter");

    if (!searchInput || !materialFilter || !categoryFilter) return;

    const search = searchInput.value.trim().toLowerCase();
    const material = materialFilter.value.trim();
    const category = categoryFilter.value;

    const categoryMap = {
        bags: "شنط",
        clothes: "ملابس",
        organizers: "منظمات",
        accessories: "إكسسوارات"
    };

    const cards = document.querySelectorAll(".rawnaq-card");
    const sections = document.querySelectorAll(".rawnaq-category");

    let visibleCount = 0;
    const noResultsMessage = document.getElementById("noResultsMessage");

    cards.forEach(function(card) {

        const section = card.closest(".rawnaq-category");
        const image = card.querySelector("img");
        const title = card.querySelector("h3");

        const name = title ? title.innerText.toLowerCase() : "";
        const alt = image ? image.alt.toLowerCase() : "";

        // Read the actual material assigned to the product
        const cardMaterial = card.dataset.material || "";

        const searchableText = name + " " + alt;

        const matchesSearch = searchableText.includes(search);

        const matchesMaterial =
            material === "all" || cardMaterial === material;

        const matchesCategory =
            category === "all" ||
            (section && categoryMap[section.id] === category);

        const show =
            matchesSearch &&
            matchesMaterial &&
            matchesCategory;

        card.style.display = show ? "" : "none";

        if (show) visibleCount++;
    });


    // Hide empty categories
    sections.forEach(function(section) {

        const sectionCards = section.querySelectorAll(".rawnaq-card");

        const hasVisibleCards = Array.from(sectionCards).some(
            card => card.style.display !== "none"
        );

        section.style.display = hasVisibleCards ? "" : "none";
    });

if (noResultsMessage) {
    noResultsMessage.style.display =
        visibleCount === 0 ? "block" : "none";
}
    // Scroll to results when button is clicked
    if (scrollToResults) {

        if (visibleCount > 0) {

            const firstVisibleSection = Array.from(sections).find(
                section => section.style.display !== "none"
            );

            if (firstVisibleSection) {
                firstVisibleSection.scrollIntoView({
                    behavior: "smooth",
                    block: "start"
                });
            }

        } 
        }
    }

