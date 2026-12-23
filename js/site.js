/* Menu and sidebar shared by every page. Edit once here; all pages update. */
var MENU = [
  ["Home", "index.html"],
  ["Publications", "publications.html"],
  ["Teaching", "teaching.html"],
  ["Experience", "experience.html"],
  ["Annotate", "https://abera87.github.io/annotate/"]
];

var PROFILE =
  '<h3 class="author__name">Dr. Tapas Nayak</h3>' +
  '<p class="author__bio">Assistant Professor</p>' +
  '<p><a href="https://mfs.iitr.ac.in/">Mehta Family School of Data Science &amp; Artificial Intelligence</a></p>' +
  '<p><a href="https://iitr.ac.in/">Indian Institute of Technology Roorkee</a>, Roorkee, India</p>';

/* [label, link, Font Awesome 4 icon] */
var LINKS = [
  ["Email", "mailto:tapas.nayak@mfs.iitr.ac.in", "fa-envelope"],
  ["Google Scholar", "https://scholar.google.com/citations?user=4AgZ2VYAAAAJ&hl=en", "fa-graduation-cap"],
  ["LinkedIn", "https://www.linkedin.com/in/tapas-nayak-95004a195/", "fa-linkedin-square"],
  ["GitHub", "https://github.com/nayakt", "fa-github"],
  ["CV", "docs/Tapas_CV.pdf", "fa-file-pdf-o"]
];

document.getElementById("header").innerHTML =
  '<div class="masthead__inner-wrap"><div class="masthead__menu">' +
  '<nav id="site-nav" class="greedy-nav"><ul class="visible-links">' +
  MENU.map(function (m, i) {
    return '<li class="masthead__menu-item' + (i ? "" : " masthead__menu-item--lg") +
      '"><a href="' + m[1] + '">' + m[0] + "</a></li>";
  }).join("") + "</ul></nav></div></div>";

document.getElementById("sidebar").innerHTML =
  '<div class="author__avatar"><img src="img/face.jpg" alt="Dr. Tapas Nayak"></div>' +
  '<div class="author__content">' + PROFILE + "</div>" +
  '<div class="author__urls-wrapper"><ul class="author__urls social-icons" style="display:block">' +
  LINKS.map(function (l) {
    return '<li><a href="' + l[1] + '"><i class="fa fa-fw ' + l[2] +
      '" aria-hidden="true"></i> ' + l[0] + "</a></li>";
  }).join("") + "</ul></div>";
