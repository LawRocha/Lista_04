const btnGerarResultado = document.getElementById("btnGerarResultado");
btnGerarResultado.addEventListener("click", gerarSorteio);

function gerarSorteio() {
    const candidatos = [
        { nome: "Jair Messias Bolsonaro", partido: "PL", img: "candidato1.png"},
        { nome: "Luiz Inácio Lula da Silva", partido: "PT", img: "candidato2.png"},
        { nome: "Ciro Gomes", partido: "PDT", img: "candidato3.png"},
        { nome: "Simone Tebet", partido: "MDB", img: "candidato4.png"}
    ];

    let indices = [0,1,2,3];
    let indicesSorteados = [];
    let vetVotos = [];

    for(let i=1; i<=2; i++) {
        let indCand = indices.splice(Math.floor(Math.random()*indices.length), 1)[0];
        indicesSorteados.push(indCand);

        let votos = Math.random() * 100;
        vetVotos.push(votos);

        document.getElementById(`nomeCandSorteado${i}`).innerHTML = candidatos[indCand].nome;
        document.getElementById(`partCandSorteado${i}`).innerHTML = candidatos[indCand].partido;
        document.getElementById(`imgCandSorteado${i}`).src = `img/${candidatos[indCand].img}`;
        document.getElementById(`votosCand${i}`).innerHTML = votos.toFixed(1);
    }

    let vencedorTexto = "";
    if(vetVotos[0] === vetVotos[1]) {
        vencedorTexto = "Empate";
        document.getElementById("percVencedor").innerHTML = "-";
    } else if(vetVotos[0] > vetVotos[1]) {
        vencedorTexto = `Candidato(a) vencedor(a): ${candidatos[indicesSorteados[0]].nome}`;
        //document.getElementById("percVencedor").innerHTML = vetVotos[0].toFixed(1) + "%";
    } else {
        vencedorTexto = `Candidato(a) vencedor(a): ${candidatos[indicesSorteados[1]].nome}`;
        //document.getElementById("percVencedor").innerHTML = vetVotos[1].toFixed(1) + "%";
    }

    document.getElementById("candVencedor").innerHTML = vencedorTexto;
}
