// Simple script to handle modal and carousel
const modal = document.getElementById("product-modal") as HTMLDivElement | null;
const modalBackdrop = document.getElementById("modal-backdrop") as HTMLDivElement | null;
const closeModalBtn = document.getElementById("close-modal") as HTMLButtonElement | null;
const carouselTrack = document.getElementById("carousel-track") as HTMLDivElement | null;
const modalTitle = document.getElementById("modal-title") as HTMLHeadingElement | null;
const prevBtn = document.getElementById("prev-slide") as HTMLButtonElement | null;
const nextBtn = document.getElementById("next-slide") as HTMLButtonElement | null;
const prevBtnMobile = document.getElementById("prev-slide-mobile") as HTMLButtonElement | null;
const nextBtnMobile = document.getElementById("next-slide-mobile") as HTMLButtonElement | null;

// Parse data safely
const productsDataElement = document.getElementById("products-data");
const productsData = JSON.parse(
    productsDataElement?.dataset.products || "{}",
);

let currentSlide = 0;
let totalSlides = 0;

function openModal(category: string) {
    if (!productsData[category] || !modalTitle || !carouselTrack || !modal) return;

    // Reset slide
    currentSlide = 0;

    // Populate Title
    modalTitle.textContent =
        category.charAt(0).toUpperCase() + category.slice(1);

    // Populate Carousel
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const items = productsData[category] as any[];
    totalSlides = items.length;

    carouselTrack.innerHTML = "";
    items.forEach((item) => {
        const slide = document.createElement("div");
        slide.className =
            "min-w-full flex flex-col md:flex-row items-center gap-8 p-4 box-border";

        // Image handling is tricky with Astro optimization in client-side JS
        // We passed the 'src' from the import, which usually works as an object or string
        const imgSrc = item.image.src || item.image;

        slide.innerHTML = `
            <div class="w-full md:w-1/2 flex justify-center bg-gray-50 rounded-xl p-8 h-80">
                <img src="${imgSrc}" alt="${item.title}" class="max-h-full max-w-full object-contain mix-blend-multiply" />
            </div>
            <div class="w-full md:w-1/2 text-left">
                <h4 class="text-2xl font-bold mb-4 text-gray-900">${item.title}</h4>
                <p class="text-gray-600 mb-6 text-lg leading-relaxed">${item.description}</p>
                <a href="#contacto" onclick="document.getElementById('product-modal').classList.add('hidden')" class="bg-gray-900 text-white px-8 py-3 rounded hover:bg-red-600 transition-colors inline-block font-medium">
                    Cotizar este modelo
                </a>
            </div>
        `;
        carouselTrack.appendChild(slide);
    });

    updateCarousel();
    modal.classList.remove("hidden");
    document.body.style.overflow = "hidden"; // Prevent background scrolling
}

function closeModal() {
    modal?.classList.add("hidden");
    document.body.style.overflow = ""; // Restore scrolling
}

function updateCarousel() {
    if (!carouselTrack) return;
    carouselTrack.style.transform = `translateX(-${currentSlide * 100}%)`;

    const updateButtons = (prev: HTMLButtonElement | null, next: HTMLButtonElement | null) => {
        if (prev) prev.disabled = currentSlide === 0;
        if (next) next.disabled = currentSlide === totalSlides - 1;

        if (prev) prev.style.opacity = currentSlide === 0 ? "0.5" : "1";
        if (next)
            next.style.opacity =
                currentSlide === totalSlides - 1 ? "0.5" : "1";
    };

    updateButtons(prevBtn, nextBtn);
    updateButtons(prevBtnMobile, nextBtnMobile);
}

// Event Listeners
document.querySelectorAll(".category-card").forEach((card) => {
    card.addEventListener("click", () => {
        const category = (card as HTMLElement).dataset.category;
        if (category) {
            openModal(category);
        }
    });
});

closeModalBtn?.addEventListener("click", closeModal);
modalBackdrop?.addEventListener("click", closeModal);

const goPrev = () => {
    if (currentSlide > 0) {
        currentSlide--;
        updateCarousel();
    }
};

const goNext = () => {
    if (currentSlide < totalSlides - 1) {
        currentSlide++;
        updateCarousel();
    }
};

prevBtn?.addEventListener("click", goPrev);
nextBtn?.addEventListener("click", goNext);
prevBtnMobile?.addEventListener("click", goPrev);
nextBtnMobile?.addEventListener("click", goNext);

// Keyboard navigation
document.addEventListener("keydown", (e) => {
    if (modal?.classList.contains("hidden")) return;
    if (e.key === "Escape") closeModal();
    if (e.key === "ArrowLeft") goPrev();
    if (e.key === "ArrowRight") goNext();
});
