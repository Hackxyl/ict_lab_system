/* =========================================
SERVICE PAGE INTERACTIONS
Keep only the service-specific UI behavior so it
works with the shared public/base navigation.
========================================= */

document.addEventListener("DOMContentLoaded", function () {

    const revealTargets = document.querySelectorAll(
       ".service-card, .stat-box, .about-card, .service-image img, .about-image img"
    );

    if (revealTargets.length) {
       if ("IntersectionObserver" in window) {
           const observer = new IntersectionObserver((entries) => {
               entries.forEach((entry) => {
                   if (entry.isIntersecting) {
                       entry.target.classList.add("show-element");
                       observer.unobserve(entry.target);
                   }
               });
           }, { threshold: 0.15 });

           revealTargets.forEach((target) => {
               if (target.tagName === "IMG") {
                   target.loading = "lazy";
                   target.decoding = "async";
               } else {
                   target.classList.add("hidden-element");
               }

               observer.observe(target);
           });
       } else {
           revealTargets.forEach((target) => {
               target.classList.add("show-element");
           });
       }
    }

    document.querySelectorAll(".btn-primary, .btn-secondary").forEach((btn) => {
       btn.addEventListener("click", function () {
           this.style.transform = "scale(0.97)";
           setTimeout(() => {
               this.style.transform = "";
           }, 140);
       });
    });

});