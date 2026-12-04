// Site sob medida da Jéssica (empresa 217), feito a partir do catálogo que ela mandou em 30/11/2026.
// Textos e valores copiados do catálogo (só corrigidos erros de digitação). Fotos: trabalhos dela, tiradas do catálogo.
window.CONTEUDO = {
  titulo: ['Serviços', 'e valores'],
  local: 'Metrô Jabaquara · São Paulo',
  chamada: 'Tudo o que você precisa saber antes de marcar: serviços, valores, horários e como funciona a minha agenda.',
  boasVindas: { titulo: ['Seja', 'bem-vinda'], texto: 'Aqui estão os serviços, os valores e como funciona minha agenda no dia a dia. Deixei tudo por escrito para facilitar, mas, se tiver qualquer dúvida, é só chamar.', assinatura: 'Jessica', foto: 'fotos/boas-vindas.jpg' },
  servicos: [
    { nome: 'Aplicação', sub: 'Alongamento em fibra de vidro', chip: 'Alongamento em fibra', texto: 'Constrói o comprimento e o formato que você imagina, com um material resistente para o dia a dia.', preco: 'R$ 190', foto: 'fotos/s-aplicacao.jpg' },
    { nome: 'Manutenção da aplicação', sub: 'Alongamento em fibra de vidro', chip: 'Manutenção do alongamento', texto: 'Renova a aplicação e mantém o resultado sempre em dia.', preco: 'R$ 130', foto: 'fotos/s-manut-aplicacao.jpg' },
    { nome: 'Banho de gel', tag: 'O mais pedido', texto: 'Fortalece e protege a unha natural, sem alterar tamanho ou formato. O esmalte também dura mais: semanas em vez de dias.', preco: 'R$ 150', foto: 'fotos/s-banho-gel.jpg' },
    { nome: 'Manutenção banho de gel', chip: 'Manutenção do banho de gel', texto: 'Repõe a proteção do banho de gel conforme a unha cresce.', preco: 'R$ 105', foto: 'fotos/s-manut-banho.jpg' },
    { nome: 'Esmaltação em gel', texto: 'Cor com brilho intenso e mais durabilidade que o esmalte comum.', preco: 'R$ 110', foto: 'fotos/s-esmaltacao.jpg' },
    { nome: 'Decoração', texto: 'O valor é definido pela complexidade da técnica e pelo tempo de execução, não pela quantidade de unhas decoradas.', preco: 'a partir de R$ 35', foto: 'fotos/s-nailart.jpg' },
  ],
  extras: [
    { titulo: ['Decoração', ''], itens: [['Simples', 'a partir de R$ 35'], ['Intermediária', 'a partir de R$ 55'], ['Avançada', 'a partir de R$ 75']], nota: 'O valor é definido pela complexidade da técnica e pelo tempo de execução, não pela quantidade de unhas decoradas.' },
    { titulo: ['Remoção e', 'reposição'], itens: [['Remoção total', 'R$ 80'], ['Reposição', 'R$ 10']], nota: 'Remoção segura, sem agredir a unha natural. A reposição é para o ajuste rápido: unha que soltou ou quebrou antes da manutenção.' },
  ],
  dias: [['Terça a sábado', 'atendimento'], ['Segunda-feira', 'sem expediente fixo'], ['Domingo', 'sem expediente, com exceções']],
  horas: ['07h', '10h', '13h', '16h', '19h', '22h · premium'],
  notaHoras: 'Horários fora da grade normal têm valor de horário premium.',
  premium: { texto: 'São horários fora do meu expediente. Consigo abrir de vez em quando, e por isso eles têm um valor a mais.', itens: [['22h', '+ R$ 50'], ['Madrugada', '+ R$ 80 (aprox.)'], ['Domingo', '+ R$ 100 (aprox.)']] },
  politicas: ['Atendimento somente com agendamento prévio.', 'O horário é reservado após a confirmação do sinal.', 'Segunda-feira não tem atendimento.', 'Domingo, mediante disponibilidade e taxa adicional.', 'Horários premium têm cobrança extra.', 'Chegou antes do horário? Aguarde ser chamada. Exceções na agenda não são abertas com frequência.'],
  cancelamento: { itens: [['Com antecedência', 'Sem custo'], ['Menos de 24h ou após o lembrete', 'Taxa de R$ 35']], nota: 'A taxa não é abatida do valor do procedimento. Ela cobre o horário reservado, que dificilmente será preenchido a tempo.' },
  diasFechados: [1], // segunda sem atendimento (políticas do catálogo)
  diasPremium: [0], // domingo só com exceção e taxa
  periodoTitulo: 'Horário de preferência',
  periodos: ['07h', '10h', '13h', '16h', '19h', '22h (premium)', 'Qualquer horário'],
  galeria: ['fotos/g1.jpg', 'fotos/g2.jpg', 'fotos/g3.jpg', 'fotos/g4.jpg', 'fotos/g5.jpg', 'fotos/s-manut-aplicacao.jpg', 'fotos/s-esmaltacao.jpg', 'fotos/s-manut-banho.jpg'],
  fotoHero: 'fotos/hero.jpg',
  logo: 'fotos/logo.png',
  // ela confirmou em 30/11: o WhatsApp de atendimento é o da conversa (o do catálogo está desatualizado)
  whatsapp: '5511958643126',
  telefone: '(11) 95864-3126',
  instagram: 'jessicaunhas.sp',
  creditoFotos: 'Fotos: trabalhos da Jessica',
};
