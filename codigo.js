function calcular() {
    let valor = parseFloat(document.getElementById("valor").value);

    let centavos = Math.round(valor * 100);

    let valores = [10000, 5000, 2000, 1000, 500, 200,
                   100, 50, 25, 10, 5, 1];

    let nomes = [
        "nota(s) de R$ 100.00",
        "nota(s) de R$ 50.00",
        "nota(s) de R$ 20.00",
        "nota(s) de R$ 10.00",
        "nota(s) de R$ 5.00",
        "nota(s) de R$ 2.00",
        "moeda(s) de R$ 1.00",
        "moeda(s) de R$ 0.50",
        "moeda(s) de R$ 0.25",
        "moeda(s) de R$ 0.10",
        "moeda(s) de R$ 0.05",
        "moeda(s) de R$ 0.01"
    ];

    let resultado = "NOTAS:\n";

    for (let i = 0; i < valores.length; i++) {
        let qtd = Math.floor(centavos / valores[i]);
        centavos = centavos % valores[i];

        if (i === 6) resultado += "MOEDAS:\n";

        resultado += qtd + " " + nomes[i] + "\n";
    }

    document.getElementById("resultado").innerText = resultado;
}
