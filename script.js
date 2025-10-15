document.getElementById('contact-form').addEventListener('submit', function(event) {
    event.preventDefault(); 
    
    let nome = document.getElementById('nome').value.trim();
    let email = document.getElementById('email').value.trim();
    let mensagem = document.getElementById('mensagem').value.trim();
    
    if (nome === '' || email === '' || mensagem === '') {
        alert('Por favor, preencha todos os campos!'); 
        return;
    }
    
    if (!email.includes('@') || !email.includes('.')) { 
        alert('E-mail inválido!');
        return;
    }

    alert('Mensagem enviada com sucesso!');
    this.reset(); 
});

document.getElementById('theme-toggle').addEventListener('click', function() {
    document.body.classList.toggle('dark-mode'); 
    this.textContent = document.body.classList.contains('dark-mode') ? 'Modo Claro' : 'Modo Escuro';
});