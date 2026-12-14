import './style.css'


const slides = document.querySelectorAll('.slide')
const btnContainer = document.querySelector('.btn-container')

generateSlideBtns(slides, btnContainer, 'index')

let btn = document.querySelectorAll('.btn')

// btnContainer.addEventListener('click', (event) => clickBtn(event, slides, btn, 'index'))
btnContainer.addEventListener('click', (event) => {
  clickBtn(event, slides, btn, 'index');
});
// debugger

// ============================= GLOBAL FUNCTIONS =============================

// slides.forEach(function (slide, index) {
//     slide.style.left = `${index * 100}%`
//     // slide.style.transform = `translateX(${index * 100}%)`
//     // slide.style.position = 'absolute'
// })

function generateSlideBtns(slides = [], btnContainer, key = 'index') {
  let result = ''     // по началу мы имеем пустой result

  for (let i = 0; i < slides.length; i++) {       // длина наших слайдов 3, если i меньше длины слайдов выполнить код ниже
    result += `<div class="btn" data-${key}="${i}">
                  <div class="btn-main"></div> 
                  <div class="btn-shadow"></div> 
               </div>`      // если условие сверху выполяются, в result добавляется html: конетейнер "dot" с data-set(key) и индекс
    // фунция выполняется несколько раз пока условие не будет равна false
  }
  btnContainer.innerHTML = result        //  потом мы пихаем в контейнер dots все содержимое переменной result 
  // и все содержимое по сути добавится в html, но в браузере
}

// function clickBtn(e, slides, btns, key = 'index') {
//   // debugger
//     if (e.target.classList.contains('btn')) {
//       // debugger
//         const index = Number(e.target.dataset[key])
//         // debugger
//         slides.forEach(function (slide, slideIndex) {
//             slide.style.left = `${(slideIndex - index) * 100}%`    // це старая функция
//             // debugger
//         })
//         // debugger
//         btns.forEach(function (btn) {
//             btn.classList.remove('active')
//         });

//         e.target.classList.add('active')
//     }
//     // debugger
// }

function clickBtn(e, slides, btns, key = 'index') {
  // debugger
  const target = e.target.closest('.btn')
  // debugger
  if (!target) return
  // debugger
  const index = Number(target.dataset[key])
  // debugger
  slides.forEach(function (slide, slideIndex) {
    // debugger
    slide.style.transform = `translateX(${(slideIndex - index) * 50}%`;
    // debugger
  })

  // debugger
  btns.forEach(function (btn) {
    btn.classList.remove('active')
    // debugger
  })

  target.classList.add('active')
  // debugger
}


























// import heroImg from './assets/hero.png'
// import javascriptLogo from './assets/javascript.svg'
// import viteLogo from './assets/vite.svg'
// import { setupCounter } from './counter.js'

// document.querySelector('#app').innerHTML = `
// <section id="center">
//   <div class="hero">
//     <img src="${heroImg}" class="base" width="170" height="179">
//     <img src="${javascriptLogo}" class="framework" alt="JavaScript logo"/>
//     <img src="${viteLogo}" class="vite" alt="Vite logo" />
//   </div>
//   <div>
//     <h1>Get started</h1>
//     <p>Edit <code>src/main.js</code> and save to test <code>HMR</code></p>
//   </div>
//   <button id="counter" type="button" class="counter"></button>
// </section>

// <div class="ticks"></div>

// <section id="next-steps">
//   <div id="docs">
//     <svg class="icon" role="presentation" aria-hidden="true"><use href="/icons.svg#documentation-icon"></use></svg>
//     <h2>Documentation</h2>
//     <p>Your questions, answered</p>
//     <ul>
//       <li>
//         <a href="https://vite.dev/" target="_blank">
//           <img class="logo" src="${viteLogo}" alt="" />
//           Explore Vite
//         </a>
//       </li>
//       <li>
//         <a href="https://developer.mozilla.org/en-US/docs/Web/JavaScript" target="_blank">
//           <img class="button-icon" src="${javascriptLogo}" alt="">
//           Learn more
//         </a>
//       </li>
//     </ul>
//   </div>
//   <div id="social">
//     <svg class="icon" role="presentation" aria-hidden="true"><use href="/icons.svg#social-icon"></use></svg>
//     <h2>Connect with us</h2>
//     <p>Join the Vite community</p>
//     <ul>
//       <li><a href="https://github.com/vitejs/vite" target="_blank"><svg class="button-icon" role="presentation" aria-hidden="true"><use href="/icons.svg#github-icon"></use></svg>GitHub</a></li>
//       <li><a href="https://chat.vite.dev/" target="_blank"><svg class="button-icon" role="presentation" aria-hidden="true"><use href="/icons.svg#discord-icon"></use></svg>Discord</a></li>
//       <li><a href="https://x.com/vite_js" target="_blank"><svg class="button-icon" role="presentation" aria-hidden="true"><use href="/icons.svg#x-icon"></use></svg>X.com</a></li>
//       <li><a href="https://bsky.app/profile/vite.dev" target="_blank"><svg class="button-icon" role="presentation" aria-hidden="true"><use href="/icons.svg#bluesky-icon"></use></svg>Bluesky</a></li>
//     </ul>
//   </div>
// </section>

// <div class="ticks"></div>
// <section id="spacer"></section>
// `

// setupCounter(document.querySelector('#counter'))
