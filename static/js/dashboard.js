document.addEventListener("DOMContentLoaded", function () {

   const menuButton = document.getElementById("mobileMenuBtn") || document.getElementById("mobileToggle");
   const mobileMenu = document.getElementById("mobileMenu") || document.querySelector(".topbar-nav");
   const userBar = document.querySelector(".topbar-right");

   function toggleMenu() {
       if (!menuButton || !mobileMenu) return;

       const isOpen = mobileMenu.classList.contains("active");
       mobileMenu.classList.toggle("active", !isOpen);
       menuButton.classList.toggle("active", !isOpen);
       document.body.classList.toggle("menu-open", !isOpen);
       menuButton.setAttribute("aria-expanded", String(!isOpen));

       if (userBar && !isOpen) {
           userBar.classList.remove("hide-user-bar");
       }
   }

   function closeMenu() {
       if (!menuButton || !mobileMenu) return;

       mobileMenu.classList.remove("active");
       menuButton.classList.remove("active");
       document.body.classList.remove("menu-open");
       menuButton.setAttribute("aria-expanded", "false");
   }

   if (menuButton && mobileMenu) {
       menuButton.addEventListener("click", function (event) {
           event.stopPropagation();
           toggleMenu();
       });

       mobileMenu.querySelectorAll("a, button").forEach(function (element) {
           element.addEventListener("click", function () {
               if (element.closest("form")) return;
               closeMenu();
           });
       });
   }

   document.addEventListener("click", function (event) {
       if (!menuButton || !mobileMenu) return;
       if (!mobileMenu.classList.contains("active")) return;
       if (mobileMenu.contains(event.target) || menuButton.contains(event.target)) return;
       closeMenu();
   });

   document.addEventListener("keydown", function (event) {
       if (event.key === "Escape") {
           closeMenu();
       }
   });

   window.addEventListener("resize", function () {
       if (window.innerWidth > 768 && mobileMenu) {
           closeMenu();
       }
   });

   setTimeout(function () {
       document.querySelectorAll(".alert").forEach(function (alert) {
           alert.style.transition = "opacity 0.5s ease";
           alert.style.opacity = "0";

           setTimeout(function () {
               alert.style.display = "none";
           }, 500);
       });
   }, 4000);

   var cards = document.querySelectorAll(".stat-card, .dashboard-card, .announcement-card, .quick-link");
   cards.forEach(function (card, index) {
       card.style.opacity = "0";
       card.style.transform = "translateY(20px)";

       setTimeout(function () {
           card.style.transition = "0.5s ease";
           card.style.opacity = "1";
           card.style.transform = "translateY(0)";
       }, index * 100);
   });

   var searchInput = document.getElementById("searchInput");
   var announcementGrid = document.querySelector(".announcement-grid");
   var searchButton = document.querySelector(".search-btn");

   if (searchInput && announcementGrid) {
       function filterAnnouncements() {
           var value = searchInput.value.toLowerCase().trim();
           var found = 0;
           var announcementCards = document.querySelectorAll(".announcement-card");

           announcementCards.forEach(function (card) {
               var title = (card.dataset.title || "").toLowerCase();
               var message = (card.dataset.message || "").toLowerCase();

               if (value === "" || title.includes(value) || message.includes(value)) {
                   card.style.display = "block";
                   found += 1;
               } else {
                   card.style.display = "none";
               }
           });

           var noResults = document.querySelector(".no-results");

           if (found === 0 && value !== "") {
               if (!noResults) {
                   var emptyState = document.createElement("div");
                   emptyState.className = "dashboard-card no-results";
                   emptyState.innerHTML = [
                       '<div class="no-results-icon"><i class="fas fa-search"></i></div>',
                       '<h3>No Announcements Found</h3>',
                       '<p>We couldn\'t find any announcements matching your search. Try different keywords.</p>'
                   ].join("");
                   announcementGrid.appendChild(emptyState);
               }
           } else if (noResults) {
               noResults.remove();
           }
       }

       searchInput.addEventListener("input", filterAnnouncements);

       if (searchButton) {
           searchButton.addEventListener("click", function (event) {
               event.preventDefault();
               filterAnnouncements();
           });
       }
   }

   var userBar = document.querySelector(".topbar-right");
   if (userBar) {
       var lastScroll = 0;

       window.addEventListener("scroll", function () {
           if (window.innerWidth > 768) return;
           if (mobileMenu && mobileMenu.classList.contains("active")) {
               userBar.classList.remove("hide-user-bar");
               return;
           }

           var currentScroll = window.pageYOffset;
           if (Math.abs(currentScroll - lastScroll) < 10) return;

           if (currentScroll > 80 && currentScroll > lastScroll) {
               userBar.classList.add("hide-user-bar");
           } else {
               userBar.classList.remove("hide-user-bar");
           }

           lastScroll = currentScroll;
       });
   }
});