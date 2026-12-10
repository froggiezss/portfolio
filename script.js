// =====================================================================
// ================= SCROLL FADE IN - RIGHT PROJECT ====================
// =====================================================================

const r_video = document.querySelectorAll(".RIGHT-PROJECT");

document.addEventListener("scroll", function() {
    r_video.forEach(r_video => {
        if(rightInView(r_video)) {
            r_video.classList.add("RIGHT-PROJECT--visible")
        }
    })
})

function rightInView(element) {
    const rect = element.getBoundingClientRect();
    return (
        rect.bottom > 0 && 
        rect.top < 
        (window.innerHeight - 150 || document.documentElement.clientHeight - 150)
    )
}

// =====================================================================
// ================== SCROLL FADE IN - LEFT PROJECT ====================
// =====================================================================

const l_video = document.querySelectorAll(".LEFT-PROJECT");

document.addEventListener("scroll", function() {
    l_video.forEach(l_video => {
        if(leftInView(l_video)) {
            l_video.classList.add("LEFT-PROJECT--visible")
        }
    })
})

function leftInView(element) {
    const rect = element.getBoundingClientRect();
    return (
        rect.bottom > 0 && 
        rect.top < 
        (window.innerHeight - 150 || document.documentElement.clientHeight - 150)
    )
}






// =====================================================================
// ====================== STAR ANIMATION - SPIN ========================
// =====================================================================

const stars = document.querySelectorAll(".star");

stars.forEach(star => {

    star.addEventListener("mouseenter", () => {

        // Remove animation so it can restart
        star.classList.remove("spin");

        // Force browser to recognize the removal
        void star.offsetWidth;

        // Add animation again
        star.classList.add("spin");

    });

});