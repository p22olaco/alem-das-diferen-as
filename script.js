
const menuButton=document.querySelector('.menu-toggle');
const nav=document.querySelector('.nav-links');
if(menuButton&&nav){menuButton.addEventListener('click',()=>{const open=nav.classList.toggle('open');menuButton.setAttribute('aria-expanded',String(open));});}
let fontScale=1;
const larger=document.querySelector('#font-plus'),smaller=document.querySelector('#font-minus'),contrast=document.querySelector('#contrast');
if(larger)larger.addEventListener('click',()=>{fontScale=Math.min(1.3,fontScale+.1);document.documentElement.style.fontSize=(16*fontScale)+'px';});
if(smaller)smaller.addEventListener('click',()=>{fontScale=Math.max(.85,fontScale-.1);document.documentElement.style.fontSize=(16*fontScale)+'px';});
if(contrast)contrast.addEventListener('click',()=>{document.body.classList.toggle('high-contrast');contrast.setAttribute('aria-pressed',String(document.body.classList.contains('high-contrast')));});
const form=document.querySelector('#contact-form');
if(form)form.addEventListener('submit',e=>{e.preventDefault();document.querySelector('#form-message').textContent='Obrigado! Este é um formulário demonstrativo; conecte-o a um serviço para receber mensagens.';form.reset();});
