document.querySelectorAll('nav a').forEach(link => {

link.addEventListener('click', function(e){

e.preventDefault()

const id = this.getAttribute('href')

document.querySelector(id).scrollIntoView({
behavior: 'smooth'
})

})

})




const itens = document.querySelectorAll(".item")

window.addEventListener("scroll", () => {

itens.forEach(item => {

const pos = item.getBoundingClientRect().top

if(pos < window.innerHeight - 100){
item.style.opacity = "1"
item.style.transform = "translateY(0)"
}

})

})