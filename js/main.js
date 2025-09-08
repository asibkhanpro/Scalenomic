// ================= sticky header =================

window.addEventListener("scroll", function () {
  const header = document.querySelector(".header_section");

  if (window.scrollY > 20) {
    header.classList.add("header_sticky");
  } else {
    header.classList.remove("header_sticky");
  }

});



// ================= scrolltop button ==================

document.addEventListener('DOMContentLoaded', function () {
  const scrollBtn = document.querySelector('.scrolltop_btn');

  if (scrollBtn) {
    // Smooth scroll to top
    scrollBtn.addEventListener('click', function (e) {
      e.preventDefault();
      window.scrollTo({
        top: 0,
        behavior: 'smooth'
      });
    });

    // Show/hide on scroll with smooth transition
    window.addEventListener('scroll', function () {
      if (window.scrollY > 500) {
        scrollBtn.classList.add('show');
      } else {
        scrollBtn.classList.remove('show');
      }
    });
  }
});




document.addEventListener('DOMContentLoaded', function() {
  const dropdownTriggers = document.querySelectorAll('.dropdown-trigger');

  dropdownTriggers.forEach(trigger => {
    trigger.addEventListener('click', function(event) {
      event.preventDefault(); // Stop the link from navigating

      const parentLi = this.closest('li.has-dropdown');

      // Close other open menus
      document.querySelectorAll('.has-dropdown.active').forEach(openMenu => {
        if (openMenu !== parentLi) {
          openMenu.classList.remove('active');
        }
      });

      // Toggle the 'active' class on the clicked menu's parent
      parentLi.classList.toggle('active');
    });
  });
});



// ================= marketing tab ==================

document.addEventListener('DOMContentLoaded', () => {
  // Select all the marketing buttons
  const marketingButtons = document.querySelectorAll('.marketing_button');

  marketingButtons.forEach(button => {
    button.addEventListener('click', (event) => {
      // Prevent the default link behavior
      event.preventDefault();

      // Find the corresponding content for the clicked button
      const content = button.nextElementSibling;

      // Deactivate all other buttons and hide their content
      marketingButtons.forEach(otherButton => {
        otherButton.classList.remove('active');
        otherButton.nextElementSibling.classList.remove('show');
      });

      // Add the 'active' class to the clicked button
      button.classList.add('active');
      // Add the 'show' class to the corresponding content
      content.classList.add('show');
    });
  });
});
