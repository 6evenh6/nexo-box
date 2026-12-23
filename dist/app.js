// Configure apenas o número confirmado da NexoBox (código do país + DDD + número).
const whatsappNumber = '5511994976489';
const nav = document.querySelector('nav');
const menu = document.querySelector('.menu-toggle');
menu.addEventListener('click', () => {const open=menu.getAttribute('aria-expanded')==='true';menu.setAttribute('aria-expanded',String(!open));nav.classList.toggle('open',!open);menu.setAttribute('aria-label',open?'Abrir menu':'Fechar menu');});
nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{menu.setAttribute('aria-expanded','false');nav.classList.remove('open');menu.setAttribute('aria-label','Abrir menu');}));
const service=document.getElementById('service');
document.querySelectorAll('[data-service]').forEach(button=>button.addEventListener('click',(event)=>{event.preventDefault();service.value=button.dataset.service;document.getElementById('contato').scrollIntoView({behavior:'smooth'});setTimeout(()=>document.getElementById('name').focus({preventScroll:true}),350);}));
const quoteForm=document.getElementById('quote-form'), result=document.getElementById('quote-result'), message=document.getElementById('quote-message'), status=document.getElementById('copy-status');
if(whatsappNumber){document.getElementById('submit-label').textContent='Solicitar pelo WhatsApp';document.getElementById('form-note').textContent='Você será direcionado ao WhatsApp para enviar sua solicitação.';}
quoteForm.addEventListener('submit',event=>{event.preventDefault();const data=new FormData(quoteForm);const text=`Olá, NexoBox! Gostaria de solicitar um orçamento.\n\nNome: ${data.get('name').trim()}\nServiço: ${data.get('service')}\nProjeto: ${data.get('description').trim()}`;message.value=text;status.textContent='';result.hidden=false;if(whatsappNumber){window.open(`https://wa.me/${whatsappNumber}?text=${encodeURIComponent(text)}`,'_blank','noopener,noreferrer');}else{result.scrollIntoView({behavior:'smooth',block:'nearest'});}});
document.getElementById('copy-button').addEventListener('click',async()=>{try{await navigator.clipboard.writeText(message.value);status.textContent='Mensagem copiada!';}catch{message.focus();message.select();status.textContent='Selecione e copie a mensagem acima.';}});
