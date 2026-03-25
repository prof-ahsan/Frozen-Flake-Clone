async function loadNavbar() {
  const response = await fetch("navbar.html");
  const navbarHTML = await response.text();
  document.getElementById("navbb").innerHTML = navbarHTML;

  function myFunction() {
        var x = document.getElementById("nav");
        if (x.style.display === "flex") {
          x.style.display = "none";
        } else {
          x.style.display = "flex";
        }
      }
  // ✅ Menu toggle functionality
//   const menuToggle = document.getElementById("menu-toggle");
//   const navLinks = document.getElementById("nav-links");

//   if (menuToggle && navLinks) {
//     menuToggle.addEventListener("click", () => {
//       navLinks.classList.toggle("active");
//     });
//   }
}

window.addEventListener("DOMContentLoaded", loadNavbar);