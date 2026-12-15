function toggleTheme() {
  // fond du site
  let body = document.body;
  body.classList.toggle("bodyDark");

  //Titres
  let headings = document.querySelectorAll("h1, h2");
  headings.forEach((heading) => {
    heading.classList.toggle("titlesDark");
  });

  // Textes
  let paragraphs = document.querySelectorAll("p");
  paragraphs.forEach((paragraph) => {
    paragraph.classList.toggle("pDark");
  });

  // En fonction de la page, on applique le thème sombre à certains éléments

  if (window.location.pathname.endsWith("personnages.html")) {
    // Fond des divs
    let boitePerso = document.querySelectorAll(".boite_perso");
    boitePerso.forEach((div) => {
      div.classList.toggle("divDark2");
    });
    // spoiler
    let spoiler = document.getElementById("spoiler");
    spoiler.classList.remove("pDark");
    spoiler.classList.toggle("spoilerDark");
  } else {
    // Fond des divs
    let sectionIntroText = document.querySelector(".section_intro_text");
    sectionIntroText.classList.toggle("divDark");
    let sectionJeux = document.querySelector(".section_jeux");
    sectionJeux.classList.toggle("divDark2");
  }
}

function applyDarkMode() {
  if (localStorage.getItem("darkMode") === "true") {
    localStorage.setItem("darkMode", "false");
  } else {
    localStorage.setItem("darkMode", "true");
  }
  toggleTheme();
}

document.addEventListener("DOMContentLoaded", () => {
  if (localStorage.getItem("darkMode") === "true") {
    toggleTheme();
  }
  if (window.location.pathname.endsWith("personnages.html")) {
    openTab("tab1"); // Ouvre l'onglet par défaut au chargement de la page
  }
});

function openTab(tabName) {
  let tab = document.getElementById(tabName);
  tab.style.display = "block";
  let otherTabs = document.querySelectorAll(".boite_perso");
  otherTabs.forEach((otherTab) => {
    if (otherTab.id !== tabName) {
      otherTab.style.display = "none";
    }
  });
}
