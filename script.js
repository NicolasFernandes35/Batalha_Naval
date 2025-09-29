// Configurações
const tamanho = 5;
const totalNavios = 3;
const navios = [];
const tentativas = [];
let acertos = 0;

// Gera navios aleatórios
while (navios.length < totalNavios) {
  const linha = Math.floor(Math.random() * tamanho);
  const coluna = Math.floor(Math.random() * tamanho);
  const pos = `${linha},${coluna}`;
  if (!navios.includes(pos)) navios.push(pos);
}


let tabela = Array.from({ length: tamanho }, () =>
  Array.from({ length: tamanho }, () => "~")
);

function mostrarTabela() {
  console.clear();
  console.log("🌊 Batalha Naval 🌊");
  console.log("Legenda: ~ = água | X = acerto | O = erro");
  console.table(tabela); // Exibe a tabela de forma tabular
  console.log("Digite sua jogada: linha,coluna (ex: 2,3) ou 'sair' para encerrar.");
}


function jogar(linha, coluna) {
  const pos = `${linha},${coluna}`;
  if (linha < 0 || linha >= tamanho || coluna < 0 || coluna >= tamanho) {
    console.log("⛔ Coordenada inválida!");
    return false;
  }
  if (tentativas.includes(pos)) {
    console.log("⚠️ Você já tentou essa posição!");
    return false;
  }

  tentativas.push(pos);

  if (navios.includes(pos)) {
    console.log("💥 Acertou um navio!");
    tabela[linha][coluna] = "X";
    acertos++;
  } else {
    console.log("🌊 Errou!");
    tabela[linha][coluna] = "O";
  }

  mostrarTabela();
  console.log(`Acertos: ${acertos} | Tentativas: ${tentativas.length}`);

  if (acertos === totalNavios) {
    console.log("🎉 Vitória! Todos os navios foram destruídos.");
    return true;
  }
  return false;
}

// Inicia o jogo
mostrarTabela();


const readline = require('readline').createInterface({
  input: process.stdin,
  output: process.stdout
});

function perguntar() {
  readline.question('Sua jogada: ', (input) => {
    if (input.trim().toLowerCase() === 'sair') {
      console.log('Jogo encerrado!');
      readline.close();
      return;
    }
    const [linha, coluna] = input.split(',').map(Number);
    if (isNaN(linha) || isNaN(coluna)) {
      console.log('Digite no formato linha,coluna (ex: 2,3)');
    } else {
      const venceu = jogar(linha, coluna);
      if (venceu) {
        readline.close();
        return;
      }
    }
    perguntar();
  });
}

perguntar();