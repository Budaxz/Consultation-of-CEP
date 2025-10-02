document.addEventListener('DOMContentLoaded', () => {

    const cepInput = document.getElementById('cep');

    cepInput.addEventListener('blur', () => {
        const cep = cepInput.value.replace(/\D/g, '');

        if (cep.length === 8) {
            buscarEndereco(cep);
        } else {
            limparFormulario();
            alert("CEP inválido. Por favor, digite um CEP com 8 números.");
        }
    });

    function buscarEndereco(cep) {
        const url = `https://viacep.com.br/ws/${cep}/json/`;

        fetch(url)
            .then(response => response.json())
            .then(data => {
                if (!data.erro) {
                    preencherFormulario(data);
                } else {
                    limparFormulario();
                    alert("Endereço não encontrado para o CEP informado.");
                }
            })
            .catch(error => {
                console.error('Ocorreu um erro na busca do CEP:', error);
                alert("Não foi possível buscar o endereço. Verifique sua conexão.");
            });
    }

    function preencherFormulario(data) {
        document.getElementById('rua').value = data.logradouro;
        document.getElementById('bairro').value = data.bairro;
        document.getElementById('cidade').value = data.localidade;
        document.getElementById('estado').value = data.uf;
    }

    function limparFormulario() {
        document.getElementById('rua').value = '';
        document.getElementById('bairro').value = '';
        document.getElementById('cidade').value = '';
        document.getElementById('estado').value = '';
    }

});