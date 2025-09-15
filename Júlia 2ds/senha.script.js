document.getElementById('senhaForm').addEventListener('submit', function(e) {
    const senha = document.getElementById('senhaNova').value;
    const confirmaSenha = document.getElementById('confirmaSenha').value;

    if (senha !== confirmaSenha) {
        alert('As senhas não coincidem. Por favor, verifique.');
        e.preventDefault();
    }
});