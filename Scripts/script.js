import { testimonials } from "./Testimonial.js";
const toggle = document.querySelector(".nav-toggle");
const menu = document.querySelector(".nav-links");
const testimonialGrid = document.querySelector('#testimonial-grid')
document.addEventListener("touchstart", () => {}, { passive: true });

toggle.addEventListener('click', ()=>{
    menu.classList.toggle('active');
})

const featured = testimonials.filter((testimonial)=>{
    return  testimonial.featured;
})

const testimonialCard = featured.map((testimonial)=>{
    return `
    <figure class="testimonial-card">
        <blockquote>
            <p class="muted-text">"${testimonial.text}"</p>
        </blockquote>
        <figcaption class="testimonial-author">
            <img src="${testimonial.avatar}" alt="${testimonial.avatarAlt}">
            <div>
                <p class="author-name">${testimonial.name}</p>
                <p class="author-role">${testimonial.role}</p>
            </div>
        </figcaption>
    </figure>
    `;
}).join("") 

testimonialGrid.innerHTML = testimonialCard


/*Form*/

const contactForm = document.querySelector('#contact-form')
const contactFormName = document.querySelector('#contact-form-name')
const contactFormEmail = document.querySelector('#contact-form-email')
const contactFormmessage = document.querySelector('#contact-form-message')

contactForm.addEventListener('submit', (e)=>{
    e.preventDefault()
    contactForm.reset()
})

