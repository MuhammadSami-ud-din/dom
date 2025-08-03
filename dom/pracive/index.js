// let first = document.querySelector('.list')
// // console.log(first)
// // console.log(first.innerText)
// const ne = document.createElement('li')
// const di = document.querySelector('.div')
// const li = document.querySelector('.list')
// di.appendChild(ne)
// ne.innerText="helo"
// // ne.classList.add('list')
// ne.style.marginBottom="30px" ;
// ne.setAttribute('class','list')
// console.log(di.childNodes)
// console.log(ne.previousElementSibling)
// console.log(di.childNodes[1])
// // di.childNodes[1].style.backgroundColor='pink';

const btn= document.querySelector('.reveal-btn')
const hidden= document.querySelector('.texr')


function reveal(){
    if(hidden.classList.contains('reveal')){
        hidden.classList.remove('reveal')
    } else(
        hidden.classList.add('reveal')
    )
}
btn.addEventListener('click', reveal)