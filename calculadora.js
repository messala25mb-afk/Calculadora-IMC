function calcularIMC() {

    // Entrada de dados
    let peso = Number(document.getElementById("peso").value);
    let altura = Number(document.getElementById("altura").value);

    // Processamento
    let valorIMC = peso / (altura * altura);

    // Classificação
    let classificacao;

    if (valorIMC < 18.5) {
        classificacao = "Abaixo do peso";
    } else if (valorIMC < 25) {
        classificacao = "Peso normal";
    } else if (valorIMC < 30) {
        classificacao = "Sobrepeso";
    } else {
        classificacao = "Obesidade";
    }

    // Saída
    document.getElementById("resultado").textContent = "Seu IMC é: " + valorIMC.toFixed(2) + " — " + classificacao;
}