// $(document).ready(...) garante que o código só rode depois da página carregar
$(document).ready(function () {

    // array de palavras secretas possíveis
    const listaPalavras = [
        "TERMO", "JOGAR", "LIVRO", "CASAR", "MUNDO",
        "SENSO", "NOBRE", "IDEIA", "PODER", "SONHO"
    ];

    // isso escolhe um número aleatório para pegar uma palavra da lista
    const indiceAleatorio = Math.floor(Math.random() * listaPalavras.length);
    // aqui guardamos a palavra secreta que foi sorteada
    const palavraSecreta = listaPalavras[indiceAleatorio];


    // esta variável controla em qual linha de palpite nós estamos
    let linhaAtual = 0;


    // isso faz o código esperar por um clique no botão "btn-checar"
    $("#btn-checar").click(function () {

        // aqui pegamos o que o usuário digitou e colocamos em maiúsculas
        let palpite = $("#input-palpite").val().toUpperCase();

        // isso verifica se o palpite não tem 5 letras
        if (palpite.length !== 5) {
            // se não tiver 5 letras, ele mostra um alerta chato
            alert("por favor, digite uma palavra com 5 letras");

        }

        // isso seleciona todas as células da linha atual
        let celulasDaLinha = $("#linha-" + linhaAtual + " .celula");


        // isso começa um loop que roda 5 vezes (uma para cada letra)
        for (let i = 0; i < 5; i++) {

            // pega a letra do palpite na posição "i"
            let letraDoPalpite = palpite[i];
            // pega a letra da palavra secreta na posição "i"
            let letraSecreta = palavraSecreta[i];
            // seleciona a célula específica (0, 1, 2, 3 ou 4) da linha
            let celula = $(celulasDaLinha[i]);

            // coloca a letra do palpite dentro da célula na tela
            celula.text(letraDoPalpite);

            // verifica se a letra do palpite é igual à letra secreta no mesmo lugar
            if (letraDoPalpite == letraSecreta) {
                // se for, pinta a célula de verde (adiciona a classe "certo")
                celula.addClass("certo");

                // se não, verifica se a palavra secreta inclui essa letra em outro lugar
            } else if (palavraSecreta.includes(letraDoPalpite)) {
                // se incluir, pinta de amarelo (adiciona "lugar-errado")
                celula.addClass("lugar-errado");

                // se não for nenhuma das anteriores (a letra não existe na palavra)
            } else {
                // pinta de cinza/marrom (adiciona a classe "errado")
                celula.addClass("errado");
            }
        }

        // --- verificando se o jogo acabou ---

        // verifica se o palpite inteiro é igual à palavra secreta
        if (palpite == palavraSecreta) {
            // se for, mostra a mensagem de parabéns
            $("#mensagem").text("parabéns, você acertou!");
            // desativa o botão de checar
            $("#btn-checar").prop("disabled", true);


        } else if (linhaAtual == 5) {
            // nossas linhas são 0, 1, 2, 3, 4, 5
            // se for, mostra a mensagem de fim de jogo e a palavra
            $("#mensagem").text("fim de jogo! a palavra era: " + palavraSecreta);
            // também desativa o botão de checar
            $("#btn-checar").prop("disabled", true);
        }

        // passa para a próxima linha (soma 1 na variável)
        linhaAtual++;
        // limpa o campo de digitação para o próximo palpite
        $("#input-palpite").val("");
    });
}); 