/* ==========================================
   ANIMASI SCROLL
========================================== */

const hiddenElements = document.querySelectorAll("section")

hiddenElements.forEach((el) => {
  el.classList.add("hidden")
})

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("show")
      }
    })
  },
  {
    threshold: 0.2,
  },
)

hiddenElements.forEach((el) => {
  observer.observe(el)
})
/* ==========================================
            DARK MODE
========================================== */

const darkBtn = document.getElementById("darkModeBtn")

// Saat halaman dibuka
if (localStorage.getItem("theme") === "dark") {
  document.body.classList.add("dark-mode")

  darkBtn.innerHTML = '<i class="bi bi-sun-fill"></i>'
} else {
  darkBtn.innerHTML = '<i class="bi bi-moon-stars-fill"></i>'
}

darkBtn.addEventListener("click", () => {
  document.body.classList.toggle("dark-mode")

  if (document.body.classList.contains("dark-mode")) {
    localStorage.setItem("theme", "dark")

    darkBtn.innerHTML = '<i class="bi bi-sun-fill"></i>'
  } else {
    localStorage.setItem("theme", "light")

    darkBtn.innerHTML = '<i class="bi bi-moon-stars-fill"></i>'
  }
})
/* ==========================================
            BACK TO TOP
========================================== */

const backToTop = document.getElementById("backToTop")

window.addEventListener("scroll", () => {
  if (window.scrollY > 300) {
    backToTop.classList.add("show")
  } else {
    backToTop.classList.remove("show")
  }
})

backToTop.addEventListener("click", () => {
  window.scrollTo({
    top: 0,

    behavior: "smooth",
  })
})
/* ==========================================
            TYPING ANIMATION
========================================== */

const typing = document.getElementById("typing")

const words = ["Web Developer", "Python Developer", "Machine Learning Enthusiast", "Mobile App Developer"]

let wordIndex = 0
let charIndex = 0
let deleting = false

function typeEffect() {
  const currentWord = words[wordIndex]

  if (!deleting) {
    typing.textContent = currentWord.substring(0, charIndex + 1)

    charIndex++

    if (charIndex === currentWord.length) {
      deleting = true

      setTimeout(typeEffect, 1500)

      return
    }
  } else {
    typing.textContent = currentWord.substring(0, charIndex - 1)

    charIndex--

    if (charIndex === 0) {
      deleting = false

      wordIndex++

      if (wordIndex === words.length) {
        wordIndex = 0
      }
    }
  }

  setTimeout(typeEffect, deleting ? 50 : 100)
}

typeEffect()
