import '/src/style.css'


const slides = document.querySelectorAll('.slide')
const grSlides = document.querySelectorAll('.grSlide')
const btnContainer = document.querySelector('.btn-container')
const btnContainerGr = document.querySelector('.btn-container-group')


// function windowResize(width){
//   if(window.innerWidth < width){
//     generateSlideBtns(slides, btnContainer, 'index')
//   }
// }

// window.onresize = function(){
//   windowResize(slides, 768)
// }

generateSlideBtns(grSlides, btnContainerGr, 'index')
generateSlideBtnsSingle(slides, btnContainer, 's-index')

let btn = document.querySelectorAll('.btn')
btn[0].classList.add('active')
let btnS = document.querySelectorAll('.btn-single')
btnS[0].classList.add('active')

slides.forEach(function (slide, index) {
    slide.style.left = `${index * 33.33}%`
    // slide.style.position = 'absolute'
})

grSlides.forEach(function (slide, index) {
    slide.style.left = `${index * 100}%`
})

btnContainerGr.addEventListener('click', (event) => {
  clickBtnGroup(event, grSlides, btn, 'index')
})

// debugger
// btnContainer.addEventListener('click', (event) => clickBtn(event, slides, btn, 'index')) це старый вызов
btnContainer.addEventListener('click', (event) => {
  // debugger
  clickBtnSingleSS(event, slides, btnS, 'sIndex')
  // debugger
})
// debugger

// ============================= GLOBAL FUNCTIONS =============================

function generateSlideBtns(slides = [], btnContainer, key) {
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

function generateSlideBtnsSingle(slides = [], btnContainer, key) {
  let result = ''     // по началу мы имеем пустой result

  for (let i = 0; i < slides.length; i++) {       // длина наших слайдов 3, если i меньше длины слайдов выполнить код ниже
    result += `<div class="btn-single" data-${key}="${i}">
                  <div class="btn-main"></div> 
                  <div class="btn-shadow"></div> 
               </div>`      // если условие сверху выполяются, в result добавляется html: конетейнер "dot" с data-set(key) и индекс
    // фунция выполняется несколько раз пока условие не будет равна false
  }
  btnContainer.innerHTML = result        //  потом мы пихаем в контейнер dots все содержимое переменной result 
  // и все содержимое по сути добавится в html, но в браузере
}

function clickBtnGroup(e, slides, btns, key = 'index') {
  const target = e.target.closest('.btn')
  if (!target) return
  // debugger
  const index = Number(target.dataset[key])
  slides.forEach(function (slide, slideIndex) {
    // slide.style.transform = `translateX(${(slideIndex - index) * 100}%`
    slide.style.left = `${(slideIndex - index) * 100}%`
    slide.style.position = 'absolute'
    // debugger
  })

  btns.forEach(function (btn) {
    btn.classList.remove('active')
  })

  target.classList.add('active')
}

function clickBtnSingleSS(e, slides, btns, key = 'index') {
  const target = e.target.closest('.btn-single')
  if (!target) return
  // debugger
  const index = Number(target.dataset[key])
  slides.forEach(function (slide, slideIndex) {
    slide.style.left = `${(slideIndex - index) * 33.3}%`
    slide.style.position = 'absolute'
    // slide.style.transform = `translateX(${(slideIndex - index) * 100}%)`
    // debugger
  })

  btns.forEach(function (btn) {
    btn.classList.remove('active')
  })

  target.classList.add('active')
}

// function sSlider(slides, width){

// }


// function clickBtnSingle(e, slides, btns, key = 'index') {
//   const target = e.target.closest('.btn')
//   if (!target) return
//   // debugger
//   const index = Number(target.dataset[key])
//   slides.forEach(function (slide, slideIndex) {
//     // slide.style.transform = `translateX(${(slideIndex - index) * 100}%`
//     slide.style.left = `${(slideIndex - index) * 33.3}%`
//     // debugger
//   })

//   btns.forEach(function (btn) {
//     btn.classList.remove('active')
//   })

//   target.classList.add('active')
// }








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
