$(document).ready(function() {

  // Typed.js animation
  var typed = new Typed('#typed-text', {
    strings: [
      'SERVICENOW ITSM',
      'SERVICENOW CMDB',
      'SERVICENOW DISCOVERY',
      'SERVICENOW INTEGRATIONS',
      'SERVICENOW SERVICE PORTAL',
      'SERVICENOW SECOPS / GRC',
      'SERVICENOW NOW ASSIST',
      'SERVICENOW AGENTIC AI'
    ],
    typeSpeed: 20,
    backSpeed: 20,
    backDelay: 500,
    startDelay: 100,
    loop: true,
    showCursor: false,
    cursorChar: '|',
    cursorColor: 'white',
    OnComplete: function(self) {
      self.cursor.style.display = 'inline-block';
    },
  });

  // Sticky header
  $(window).scroll(function() {
    if ($(this).scrollTop() > 1) {
      $(".header-area").addClass("sticky");
    } else {
      $(".header-area").removeClass("sticky");
    }
    updateActiveSection();
  });

  // Mobile menu toggle
  $('.menu_icon').on('click', function() {
    $('.navbar').toggleClass('mobile-open');
  });

  // Close mobile menu when a nav link is clicked
  $('.navbar li a').on('click', function() {
    $('.navbar').removeClass('mobile-open');
  });

  // Smooth scroll on nav link click
  $(".header ul li a").click(function(e) {
    e.preventDefault();

    var target = $(this).attr("href");

    if (target === "#home") {
      $("html, body").animate({ scrollTop: 0 }, 500);
    } else {
      var offset = $(target).offset().top - 40;
      $("html, body").animate({ scrollTop: offset }, 500);
    }

    $(".header ul li a").removeClass("active");
    $(this).addClass("active");
  });

  // ScrollReveal animations
  ScrollReveal({
    distance: "100px",
    duration: 2000,
    delay: 200
  });

  ScrollReveal().reveal(".header a, .profile-photo, .about-content", {
    origin: "left"
  });
  ScrollReveal().reveal(".header ul, .profile-text", {
    origin: "right"
  });
  ScrollReveal().reveal(".project-title, .contact-title", {
    origin: "top"
  });
  ScrollReveal().reveal(".projects, .contact, .exp-timeline-box", {
    origin: "bottom"
  });

  // Contact form — inline success/error message (no redirect)
  const scriptURL = 'https://script.google.com/macros/s/AKfycbx88Zo07LQRDmPCuK-Gv8YcKHCgIXNxDMHzJbe4QPipYo89LsUCyOLNq86pYbLFUO9e/exec';
  const form = document.forms['contact-form'];
  const msg = document.getElementById("msg");

  form.addEventListener('submit', function(e) {
    e.preventDefault();
    var submitBtn = form.querySelector('.submit');
    submitBtn.value = 'Sending...';
    submitBtn.disabled = true;
    msg.innerHTML = "";

    fetch(scriptURL, { method: 'POST', body: new FormData(form) })
      .then(function(response) {
        if (response.ok) {
          msg.innerHTML = "&#10003; Message sent successfully! I'll get back to you soon.";
          msg.style.color = "#5fbb4a";
          form.reset();
        } else {
          msg.innerHTML = "Something went wrong. Please try again.";
          msg.style.color = "#ff6b6b";
        }
      })
      .catch(function(error) {
        console.error('Error!', error.message);
        msg.innerHTML = "Error submitting the form. Please check your connection.";
        msg.style.color = "#ff6b6b";
      })
      .finally(function() {
        submitBtn.value = 'Send Message';
        submitBtn.disabled = false;
      });
  });

  // Skill progress bar animation — fires as soon as section enters viewport
  var skillsAnimated = false;
  $(window).scroll(function() {
    if (skillsAnimated) return;
    var skillsSection = $('.skills-section');
    if (!skillsSection.length) return;
    var rect = skillsSection[0].getBoundingClientRect();
    var windowHeight = window.innerHeight || document.documentElement.clientHeight;
    if (rect.top < windowHeight && rect.bottom > 0) {
      skillsAnimated = true;
      $('.progress').each(function() {
        var completion = $(this).data('completion');
        $(this).css('width', completion);
      });
    }
  });

});

function updateActiveSection() {
  var scrollPosition = $(window).scrollTop();

  if (scrollPosition === 0) {
    $(".header ul li a").removeClass("active");
    $(".header ul li a[href='#home']").addClass("active");
    return;
  }

  $("section").each(function() {
    var target = $(this).attr("id");
    if (!target) return;
    var offset = $(this).offset().top;
    var height = $(this).outerHeight();

    if (scrollPosition >= offset - 40 && scrollPosition < offset + height - 40) {
      $(".header ul li a").removeClass("active");
      $(".header ul li a[href='#" + target + "']").addClass("active");
    }
  });
}
