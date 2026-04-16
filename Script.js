const btnCalcular = document.getElementById('btnCalcular');

btnCalcular.addEventListener('click', function() {

    const peso = parseFloat(document.getElementById('peso').value);
    const altura = parseFloat(document.getElementById('altura').value);
    
    const displayIMC = document.getElementById('valorIMC');
    const displayClassificacao = document.getElementById('classificacao');

    if (peso > 0 && altura > 0) {
        const imc = (peso / (altura * altura)).toFixed(2);
        displayIMC.textContent = `Seu IMC é: ${imc}`;

        let categoria = "";
        if (imc < 18.5) categoria = "Abaixo do peso";
        else if (imc < 25) categoria = "Peso normal";
        else if (imc < 30) categoria = "Sobrepeso";
        else categoria = "Obesidade";

        displayClassificacao.textContent = `Classificação: ${categoria}`;
    } else {
        alert("Por favor, insira valores válidos!");
    }
});