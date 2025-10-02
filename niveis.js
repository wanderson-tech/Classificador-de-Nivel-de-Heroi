let heroiEscolhido = "Clark Kent"
let quantidadeDeXp = "1001"
let nivelAtual

if  (quantidadeDeXp <= 1000) {
    nivelAtual = "Ferro";
} else if (quantidadeDeXp <= 1001 && quantidadeDeXp <= 2000) {
    nivelAtual = "Bronze";
} else if (quantidadeDeXp <= 2001 && quantidadeDeXp <= 5000) {
    nivelAtual = "prata";
}  else if (quantidadeDeXp <= 5001 && quantidadeDeXp <= 7000) {
    nivelAtual = "ouro";
} else if (quantidadeDeXp <= 7001 && quantidadeDeXp <= 8000) {
    nivelAtual = "platina";
} else if (quantidadeDeXp <= 8001 && quantidadeDeXp <= 9000) {
    nivelAtual = "acendente";
} else if (quantidadeDeXp <= 9001 && quantidadeDeXp <= 10.000) {
    nivelAtual = "imortal";
} else {
    quantidadeDeXp <= 10.001
    nivelAtual = "radiante";
}

console.log("O Herói de nome: " + heroiEscolhido + " está no nível: " + nivelAtual);

 