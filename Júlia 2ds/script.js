document.getElementById('loginForm').addEventListener('submit', function(e) {
    const email = document.getElementById('emailLogin').value;
    const senha = document.getElementById('senhaLogin').value;

    if (email.trim() === '' || senha.trim() === '') {
        alert('Por favor, preencha todos os campos.');
        e.preventDefault();
    } else if (!email.includes('@')) {
        alert('Por favor, insira um e-mail válido.');
        e.preventDefault();
    } else if (senha.length < 8) {
        alert('A senha deve ter pelo menos 8 caracteres.');
        e.preventDefault();
    }
});