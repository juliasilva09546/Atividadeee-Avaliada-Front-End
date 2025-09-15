const cepInput = document.getElementById('cep');

cepInput.addEventListener('input', function(e) {
    let value = e.target.value.replace(/\D/g, ''); 
    let formattedValue = '';

    if (value.length > 5) {
        formattedValue = value.substring(0, 5) + '-' + value.substring(5, 8);
    } else {
        formattedValue = value;
    }
    
    e.target.value = formattedValue;
});

document.querySelector('form').addEventListener('submit', function(e) {
    const cep = cepInput.value;
    const cepPattern = /^\d{5}-\d{3}$/;

    if (!cepPattern.test(cep)) {
        alert('Por favor, insira um CEP válido no formato 00000-000.');
        e.preventDefault();
    }
});