const menuToggle = document.querySelector('.menu-toggle');
const nav = document.querySelector('.nav');
const navLinks = document.querySelectorAll('.nav a');

if (menuToggle && nav) {
  menuToggle.addEventListener('click', () => {
    const isOpen = nav.classList.toggle('open');
    menuToggle.setAttribute('aria-expanded', String(isOpen));
  });

  navLinks.forEach((link) => {
    link.addEventListener('click', () => {
      nav.classList.remove('open');
      menuToggle.setAttribute('aria-expanded', 'false');
    });
  });
}

const dateInput = document.getElementById('data');
if (dateInput) {
  const today = new Date();
  const yyyy = today.getFullYear();
  const mm = String(today.getMonth() + 1).padStart(2, '0');
  const dd = String(today.getDate()).padStart(2, '0');
  dateInput.min = `${yyyy}-${mm}-${dd}`;
}

const faqItems = document.querySelectorAll('.faq-list details');
faqItems.forEach((item) => {
  item.addEventListener('toggle', () => {
    if (item.open) {
      faqItems.forEach((other) => {
        if (other !== item) other.open = false;
      });
    }
  });
});

const form = document.getElementById('booking-form');
const formMessage = document.getElementById('form-message');

if (form && formMessage) {
  form.addEventListener('submit', (event) => {
    event.preventDefault();

    const nome = document.getElementById('nome')?.value.trim();
    const telefone = document.getElementById('telefone')?.value.trim();
    const servico = document.getElementById('servico')?.value.trim();
    const data = document.getElementById('data')?.value.trim();

    if (!nome || !telefone || !servico || !data) {
      formMessage.style.color = '#ff9b9b';
      formMessage.textContent = 'Por favor, preencha todos os campos obrigatórios.';
      return;
    }

    formMessage.style.color = '#9be39b';
    formMessage.textContent = 'Agendamento enviado com sucesso! Em breve entraremos em contato.';

    const whatsappText = encodeURIComponent(
      `Olá! Quero confirmar meu agendamento:%0A` +
      `Nome: ${nome}%0A` +
      `Telefone: ${telefone}%0A` +
      `Serviço: ${servico}%0A` +
      `Data: ${data}`
    );

    setTimeout(() => {
      window.open(`https://wa.me/5500000000000?text=${whatsappText}`, '_blank', 'noopener');
      form.reset();
    }, 700);
  });
}
