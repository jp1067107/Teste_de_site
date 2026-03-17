// Rolagem suave para os links do menu
document.querySelectorAll('nav a').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        const sectionId = this.getAttribute('href');
        document.querySelector(sectionId).scrollIntoView({
            behavior: 'smooth'
        });
    });
});

// Tratamento do formulário de contato
const contactForm = document.getElementById('contact-form');
if (contactForm) {
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Simulação de envio
        const formData = new FormData(this);
        const name = this.querySelector('input[type="text"]').value;
        
        alert(`Obrigado, ${name}! Recebemos sua mensagem e entraremos em contato em breve.`);
        this.reset();
    });
}

// Efeito simples no scroll para o header
window.addEventListener('scroll', function() {
    const header = document.querySelector('header');
    if (window.scrollY > 50) {
        header.style.padding = '0.5rem 10%';
    } else {
        header.style.padding = '1rem 10%';
    }
});
