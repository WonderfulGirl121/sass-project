document.addEventListener("DOMContentLoaded" , function(){



const navMenu=document.querySelector("#nav-menu");
const navToggle=document.querySelector("#nav-togglebtn");

const btnHeader=document.querySelector("#btn_header")

btnHeader.addEventListener('click' ,sayhellow)

function sayhellow(){
    alert('hi');
    console.log('hiiiii')
}
//show menu
navToggle.addEventListener("click",showMenu)
navMenu.addEventListener("click",toggleShow)    
    function showMenu(){
        // if(navMenu.classList.contains("show-menu")){
        //     console.log ("click")
        //     navMenu.classList.remove("show-menu")}
            
        //     else
        //     navMenu.classList.add("show-menu")

    navMenu.classList.toggle("show-menu");
    }
    function toggleShow(){
    navMenu.classList.toggle("show-menu");

    }



//change background header
function scrollHeader(){
    const nav=document.getElementById('header')

    if(this.scrollY >= 80)
         nav.classList.add('scroll_header')
    else
         nav.classList.remove('scroll_header')
}
window.addEventListener('scroll',scrollHeader)

//scroll section active link
const sections=document.querySelectorAll('section[id]')
function scrollActive(){
    const scrollY=window.scrollY
    sections.forEach(current=>{
        const sectionHeight=current.offserHeight,
        sectionTop=current.offsetTop-50,
        sectionId=current.getAttribute('id');
        if(scrollY>sectionTop && scrollY<=sectionTop+sectionHeight)
            {
            document.querySelector('.nav__menu a[href*=' +sectionId +']').classList.add('active-link')
            }
        else
        {
            document.querySelector('.nav__menu a[href*=' +sectionId +']').classList.remove('active-link')


        }
    })
}
window.addEventListener('scroll',scrollActive)

//scroll icon
function scrollUp(){
    const scrollUp=document.getElementById('scroll-up');
    if(this.scrollY>=540) scrollUp.classList.add('show-scroll');
    else scrollUp.classList.remove('show-scroll')
}
window.addEventListener('scroll',scrollUp)


})