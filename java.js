function calcularIMC() {
    // 1. Pegar os elementos do HTML
    const pesoInput = document.getElementById('peso');
    const alturaInput = document.getElementById('altura');
    const resultadoDiv = document.getElementById('resultado');

    // 2. Converter valores para números
    const peso = parseFloat(pesoInput.value);
    const altura = parseFloat(alturaInput.value);

    // 3. Validação de Dados (Desafio Opcional)
    if (isNaN(peso) || isNaN(altura) || peso <= 0 || altura <= 0) {
        resultadoDiv.innerHTML = "Por favor, insira valores válidos.";
        resultadoDiv.className = "erro";
        return; // Para a função aqui
    }

    // 4. Cálculo do IMC
    const imc = peso / (altura * altura);
    let classificacao = "";
    let classeCor = "";

    // 5. Tabela de Classificação (Lógica Condicional)
    if (imc < 18.5) {
        classificacao = "Abaixo do peso";
        classeCor = "abaixo";
    } else if (imc >= 18.5 && imc <= 24.9) {
        classificacao = "Peso normal";
        classeCor = "normal";
    } else if (imc >= 25.0 && imc <= 29.9) {
        classificacao = "Sobrepeso";
        classeCor = "sobrepeso";
    } else if (imc >= 30.0 && imc <= 34.9) {
        classificacao = "Obesidade grau I";
        classeCor = "obesidade";
    } else if (imc >= 35.0 && imc <= 39.9) {
        classificacao = "Obesidade grau II";
        classeCor = "obesidade";
    } else {
        classificacao = "Obesidade grau III";
        classeCor = "obesidade";
    }

    // 6. Exibir o resultado na tela
    resultadoDiv.className = classeCor; // Muda a cor do fundo/texto
    resultadoDiv.innerHTML = `Seu IMC é ${imc.toFixed(2)}. <br> Classificação: ${classificacao}.`;
}

// Função para o botão Limpar (Desafio Opcional)
function limparCampos() {
    document.getElementById('peso').value = "";
    document.getElementById('altura').value = "";
    const resultadoDiv = document.getElementById('resultado');
    resultadoDiv.innerHTML = "";
    resultadoDiv.className = "";
}
