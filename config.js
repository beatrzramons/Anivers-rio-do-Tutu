/*
  Tudo que é pessoal no site fica aqui.
  - Fotos: coloque os arquivos na pasta /fotos e preencha "src" (ex.: "fotos/nos-dois.jpg").
    Enquanto "src" estiver vazio, aparece uma figurinha "em breve".
  - Música: coloque o arquivo .mp3 na pasta /musica e preencha "src" (ex.: "musica/nossa-musica.mp3").
*/
window.ANIVERSARIO = {
  nome: "Arthur",
  idade: 19,
  data: "2026-12-15",
  assinatura: "Bibi",

  fotos: [
    { src: "", legenda: "Nosso primeiro rolê" },
    { src: "", legenda: "Dia de jogo juntos" },
    { src: "", legenda: "Aquela foto torta que eu amo" },
    { src: "", legenda: "Nós dois, sempre" },
    { src: "", legenda: "Meu lugar favorito: do seu lado" },
    { src: "", legenda: "O próximo capítulo" },
  ],

  musica: {
    src: "",
    titulo: "",
    artista: "",
  },

  // 4-3-3: goleiro, 4 defensores, 3 meias, 3 atacantes
  escalacao: [
    { numero: 1, posicao: "Goleiro", motivo: "Você segura minhas barras sem deixar nada passar." },
    { numero: 2, posicao: "Lateral", motivo: "Seu abraço é o lugar mais seguro que eu conheço." },
    { numero: 3, posicao: "Zagueiro", motivo: "Sua paciência comigo, até quando eu falo durante o jogo." },
    { numero: 4, posicao: "Zagueiro", motivo: "Você me faz rir até quando o dia tá perdido." },
    { numero: 6, posicao: "Lateral", motivo: "O jeito que você xinga o juiz e depois ri de si mesmo." },
    { numero: 5, posicao: "Volante", motivo: "Você lembra das pequenas coisas que eu conto." },
    { numero: 8, posicao: "Meia", motivo: "Seu olhar quando acha que eu não tô vendo." },
    { numero: 7, posicao: "Meia", motivo: "Você torce por mim do jeito que torce pelo São Paulo: sem desistir nunca." },
    { numero: 11, posicao: "Ponta", motivo: "Os planos que a gente faz juntos, mesmo os mais doidos." },
    { numero: 10, posicao: "Camisa 10", motivo: "Você é o craque da minha vida. Dribla qualquer dia ruim meu, igual o Ney." },
    { numero: 9, posicao: "Centroavante", motivo: "Simplesmente por ser você. Gol garantido todo dia." },
  ],

  carta: [
    "Meu amor,",
    "Hoje o estádio é todo seu. São 19 anos de um cara que faz tudo ficar mais leve, que comemora as minhas vitórias como se fossem gol no último minuto e que segura a minha mão nos dias de derrota.",
    "Obrigada por ser meu parceiro de arquibancada, de risada e de vida. Eu fico feliz só de saber que estou no mesmo time que você.",
    "Que esse ano novo seu venha cheio de títulos, de gols bonitos e de nós dois. Feliz aniversário, meu craque.",
  ],
};
