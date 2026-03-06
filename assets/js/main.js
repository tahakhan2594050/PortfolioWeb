/*=============== HOME SPLIT TEXT ===============*/
const{ animate, stagger, text } = anime
 
const { chars: chars1 } = text.split('.home__profession-1', { chars: true })
const { chars: chars2 } = text.split('.home__profession-2', { chars: true })

animate(chars1, {
   y: [
      { to: ['100%', '0%'] },
      { to: '-100%', delay: 4000, ease: 'in(3)'}
   ],
   duration: 900,
   ease: 'out(3)',
   delay: stagger(80),
   loop: true,
})

animate(chars2, {
   y: [
      { to: ['100%', '0%'] },
      { to: '-100%', delay: 4000, ease: 'in(3)'}
   ],
   duration: 900,
   ease: 'out(3)',
   delay: stagger(80),
   loop: true,
})

/*=============== SWIPER PROJECTS ===============*/
const swiperProjects = new Swiper('.projects__swiper', {
   loop: true,
   spaceBetween: 24,
   slidesPerView: 'auto',
   grabCursor: true,
   speed: 600,

   pagination: {
      el: '.swiper-pagination',
      clickable: true,
   },

   autoplay: {
      delay: 3000,
      disableOnInteraction: false,
   },
})

/*=============== WORK TABS ===============*/
const tabs = document.querySelectorAll('[data-target]'),
      tabContents = document.querySelectorAll('[data-content]')

tabs.forEach((tab) => {
   tab.addEventListener('click', () => {
      const targetSelector = tab.dataset.target,
            targetContent = document.querySelector(targetSelector)

      // Disable all content and active tabs
      tabContents.forEach((content) => content.classList.remove('work-active'))
      tabs.forEach((t) => t.classList.remove('work-active'))

      // Activate the tab and corresponding content
      tab.classList.add('work-active')
      targetContent.classList.add('work-active')
   })
})

/*=============== SERVICES ACCORDION ===============*/
const servicesButtons = document.querySelectorAll('.services__button')

servicesButtons.forEach(button => {
   // Add your height to services info
   const heightInfo = document.querySelector('.services__info')
         heightInfo.style.height = heightInfo.scrollHeight + 'px'

   button.addEventListener('click', () => {
      const servicesCards = document.querySelectorAll('.services__card'),
            currentCard = button.parentNode,
            currentInfo = currentCard.querySelector('.services__info'),
            isCardOpen = currentCard.classList.contains('services-open')

      // Close all other services info
      servicesCards.forEach(card => {
         card.classList.replace('services-open', 'services-close')

         const info = card.querySelector('.services__info')
               info.style.height = '0'
      })

      // Open only if not already open
      if(!isCardOpen){
         currentCard.classList.replace('services-close', 'services-open')
         currentInfo.style.height = currentInfo.scrollHeight + 'px'
      }
   })
})

/*=============== TESTIMONIALS OF DUPLICATE CARDS ===============*/
// Duplicate images to make the animation work
const tracks = document.querySelectorAll('.testimonials__content');

tracks.forEach(track => {
   const cards = [...track.children]; // spread to make a static copy

   // Duplicate cards only once
   for (const card of cards) {
      track.appendChild(card.cloneNode(true));
   }
})

/*=============== COPY EMAIL IN CONTACT ===============*/
const copyBtn = document.getElementById('contact-btn'),
      copyEmail = document.getElementById('contact-email').textContent

copyBtn.addEventListener('click', () => {
   // Use the clipboard API to copy text
   navigator.clipboard.writeText(copyEmail).then(() => {
      copyBtn.innerHTML = 'Email copied <i class="ri-check-line"></i>'

      // Restore the original text
      setTimeout(() => {
         copyBtn.innerHTML = 'Copy email <i class="ri-file-copy-line"></i>'
      }, 2000)
   })
})

/*=============== CURRENT YEAR OF THE FOOTER ===============*/ 
const textYear = document.getElementById('footer-year'), 
      currentYear = new Date().getFullYear()

// Each year it is updated to the current year
textYear.textContent = currentYear

/*=============== SCROLL SECTIONS ACTIVE LINK ===============*/
const sections = document.querySelectorAll('section[id]')

const scrollActive = () => {
   // We get the position by scrolling down
   const scrollY = window.scrollY

   sections.forEach(section => {
      const id = section.id, // id of each section
            top = section.offsetTop - 50, // Distance from the top edge
            height = section.offsetHeight, // Element height
            link = document.querySelector('.nav__menu a[href*=' + id + ']') // id nav link

      if(!link) return

      link.classList.toggle('active-link', scrollY > top && scrollY <= top + height)
   })
}
window.addEventListener('scroll', scrollActive)

/*=============== CUSTOM CURSOR ===============*/
const cursor = document.querySelector('.cursor')
let mouseX = 0, mouseY = 0 // Store mouse position

const cursorMove = () => {
   // Position the cursor
   cursor.style.left = `${mouseX}px`
   cursor.style.top = `${mouseY}px`
   cursor.style.transform = 'translate(-50%, -50%)'

   // Update the cursor animation
   requestAnimationFrame(cursorMove)
}

document.addEventListener('mousemove', (e) => {
  mouseX = e.clientX
  mouseY = e.clientY
})

cursorMove()

/* Hide custom cursor on links */
const a = document.querySelectorAll('a');

a.forEach(item => {
   item.addEventListener('mouseover', () => {
      cursor.classList.add('hide-cursor');
   })
   item.addEventListener('mouseleave', () => {
      cursor.classList.remove('hide-cursor');
   })
})

/*=============== SCROLL REVEAL ANIMATION ===============*/
const sr = ScrollReveal({
   origin: 'top',
   distance: '60px',
   duration: 2000,
   delay: 300,
   // reset: true, // Animations repeat
})

sr.reveal(`.home__image, .projects__container, .work__container, 
           .testimonials__container, .contact__container`)
sr.reveal(`.home__data`, {delay: 900, origin: 'bottom'})
sr.reveal(`.home__info`, {delay: 1200, origin: 'bottom'})
sr.reveal(`.home__social, .home__cv`, {delay: 1500})
sr.reveal(`.about__data`, {origin: 'left'})
sr.reveal(`.about__image`, {origin: 'right'})
sr.reveal(`.services__card`, {interval: 100})

/*=============== LIGHT DARK THEME ===============*/
const themeButton = document.getElementById('theme-button')
const lightTheme = 'light-theme'
const iconTheme = 'ri-sun-line'

// Previously selected theme (if user selected)
const selectedTheme = localStorage.getItem('selected-theme')
const selectedIcon = localStorage.getItem('selected-icon')

// We obtain the current theme that the interface has by validating the light-theme class
const getCurrentTheme = () => document.body.classList.contains(lightTheme) ? 'dark' : 'light'
const getCurrentIcon = () => themeButton.classList.contains(iconTheme) ? 'ri-moon-line' : 'ri-sun-line'

// We validate if the user previously chose a theme
if (selectedTheme) {
  // If the validation is fulfilled, we ask what the issue was to know if we activated or deactivated the light theme
  document.body.classList[selectedTheme === 'dark' ? 'add' : 'remove'](lightTheme)
  themeButton.classList[selectedIcon === 'ri-moon-line' ? 'add' : 'remove'](iconTheme)
}

// Activate / deactivate the theme manually with the button
themeButton.addEventListener('click', () => {
    // Add or remove the light / icon theme
    document.body.classList.toggle(lightTheme)
    themeButton.classList.toggle(iconTheme)
    // We save the theme and the current icon that the user chose
    localStorage.setItem('selected-theme', getCurrentTheme())
    localStorage.setItem('selected-icon', getCurrentIcon())
})
