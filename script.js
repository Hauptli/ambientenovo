document.addEventListener('DOMContentLoaded', () => {
    const telefoneInput = document.getElementById('telefone');
    const nomeInput = document.getElementById('nome');
    const servicoSelect = document.getElementById('servico');
    const mensagemTextarea = document.getElementById('mensagem');
    const btnEnviar = document.getElementById('enviarWhatsApp');
    const toggle = document.getElementById('menu-toggle');
    const navMenu = document.getElementById('nav-menu');
  
    // Máscara de telefone otimizada
    telefoneInput.addEventListener('input', e => {
      let val = e.target.value.replace(/\D/g, '').slice(0, 11);
      let formatado = '';
      if (val.length > 0) formatado = `(${val.slice(0, 2)}`;
      if (val.length >= 3) formatado += `) ${val.slice(2, 7)}`;
      if (val.length >= 8) formatado += `-${val.slice(7, 11)}`;
      e.target.value = formatado;
    });
  
    // Enviar mensagem via WhatsApp
    btnEnviar.addEventListener('click', () => {
      const nome = nomeInput.value.trim();
      const telefone = telefoneInput.value.replace(/\D/g, '');
      const servico = servicoSelect.value;
      const mensagem = mensagemTextarea.value.trim();
  
      if (!nome) {
        alert('Por favor, preencha seu nome.');
        nomeInput.focus();
        return;
      }
      if (!telefone || (telefone.length !== 10 && telefone.length !== 11)) {
        alert('Informe um telefone válido (10 ou 11 dígitos).');
        telefoneInput.focus();
        return;
      }
      if (!servico) {
        alert('Selecione um tipo de serviço.');
        servicoSelect.focus();
        return;
      }
  
      const texto = encodeURIComponent(
        `Olá, meu nome é ${nome}.
  Gostaria de solicitar um orçamento para o serviço de ${servico}.
  ${mensagem ? 'Detalhes: ' + mensagem + '\n' : ''}
  Meu telefone para contato é: ${telefone}`
      );
  
      const numeroWhatsApp = '5548984438177';
      window.open(`https://wa.me/${numeroWhatsApp}?text=${texto}`, '_blank');
    });
  
    // Menu mobile com aria-expanded para acessibilidade
    toggle.addEventListener('click', () => {
      const expanded = navMenu.classList.toggle('active');
      toggle.setAttribute('aria-expanded', expanded);
    });
  
    navMenu.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        navMenu.classList.remove('active');
        toggle.setAttribute('aria-expanded', false);
      });
    });
  });s