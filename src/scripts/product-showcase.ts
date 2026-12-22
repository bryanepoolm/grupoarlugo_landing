document.querySelectorAll<HTMLButtonElement>(".category-card").forEach(card => {
    const modal = document.getElementById(card.dataset.category!) as HTMLDialogElement;
    const slides = modal.querySelectorAll("article");
    let current = 0;
    function select(index: number) {
        current = (index + slides.length) % slides.length;
        slides.forEach((slide, i) => {
            slide.inert = i !== current;
            slide.setAttribute("aria-hidden", String(slide.inert));
        });
        modal.style.setProperty("--shift", -100 * current + "%");
        modal.querySelector("output")!.value = (current + 1) + " / " + slides.length;
    }
    card.onclick = () => {
        select(0);
        modal.showModal();
        modal.scrollTop = 0;
    };
    modal.querySelectorAll<HTMLButtonElement>("[data-step]").forEach(button => {
        button.onclick = () => select(current + Number(button.dataset.step));
    });
    modal.onclick = e => {
        const rect = modal.getBoundingClientRect();
        if ((e.target as Element).closest(".close,a") || (e.target === modal && (e.clientX < rect.left ||
            e.clientX > rect.right || e.clientY < rect.top || e.clientY > rect.bottom))) modal.close();
    };
    modal.onkeydown = e => {
        if(e.key === "ArrowRight") select(current + 1);
        if(e.key === "ArrowLeft") select(current - 1);
    };
    let start: Touch;
    modal.ontouchstart = e => start = e.touches[0];
    modal.ontouchend = e => {
        const dx = start.clientX - e.changedTouches[0].clientX;
        if (Math.abs(dx) > Math.max(50,Math.abs(start.clientY - e.changedTouches[0].clientY))) select(current + Math.sign(dx));
    };
});

