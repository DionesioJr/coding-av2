/* ============================================================
   BANCO DE QUESTÕES  (r = índice da alternativa correta: 0=A … 4=E)
   Texto entre `crases` vira código inline.

   Organização:
     01 a 07  DOM
     08 a 10  TypeScript e lógica
     11 a 12  Código limpo
     13 a 15  Uso de IA
     16 a 20  Git, README e publicação
     21 a 30  Questões adicionais (DOM, TypeScript, código limpo, IA, Git/deploy)
   ============================================================ */
const Q = [
  /* ===================== DOM ===================== */
  /* 1 */
  {
    tema: "DOM: seleção",
    blocos: [
      { t: "p", v: "Uma página possui o seguinte parágrafo:" },
      { t: "code", v: '<p id="saldo">R$ 150,00</p>' },
      { t: "p", v: "Qual instrução obtém a referência a esse parágrafo pelo seu identificador?" }
    ],
    op: [
      'document.createElement("p")',
      'document.body.appendChild("saldo")',
      'document.getElementById("saldo")',
      'document.body.removeChild("saldo")',
      'document.addEventListener("saldo")'
    ],
    r: 2,
    exp: "`getElementById` recebe o valor do atributo `id` e devolve o elemento correspondente. As outras instruções servem para criar, inserir, remover elementos ou registrar eventos."
  },
  /* 2 */
  {
    tema: "DOM: alterar conteúdo",
    blocos: [
      { t: "p", v: "A variável `aviso` guarda a referência a um parágrafo da página. Para substituir o texto exibido nele por “Inscrições abertas”, utiliza-se:" }
    ],
    op: [
      '`aviso.textContent = "Inscrições abertas";`',
      '`aviso.addEventListener("Inscrições abertas");`',
      '`aviso.id = "Inscrições abertas";`',
      '`document.createElement("Inscrições abertas");`',
      '`aviso.remove("Inscrições abertas");`'
    ],
    r: 0,
    exp: "A propriedade `textContent` define o texto de um elemento. Alterar o `id` muda apenas o identificador, e as demais instruções não modificam o texto."
  },
  /* 3 */
  {
    tema: "DOM: criação de elementos",
    blocos: [
      { t: "p", v: "Considere o elemento da página e o código executado após o carregamento do documento:" },
      { t: "code", v: '<ol id="compras"></ol>' },
      { t: "code", v: `const compras = document.getElementById("compras") as HTMLOListElement;

for (const produto of ["Arroz", "Feijão", "Café"]) {
  const linha = document.createElement("li");
  linha.textContent = produto;
  compras.appendChild(linha);
}

console.log(compras.children.length);` },
      { t: "p", v: "Qual é o resultado da execução?" }
    ],
    op: [
      "A lista permanece vazia e o console exibe 0.",
      "A lista exibe apenas “Café” e o console exibe 1.",
      "A lista exibe três itens e o console exibe 0.",
      "A lista exibe os três produtos e o console exibe 3.",
      "Ocorre erro, pois `appendChild` não pode ser chamado dentro de um laço."
    ],
    r: 3,
    exp: "A cada repetição um novo `li` é criado, recebe o texto e é inserido na lista. Ao final há três filhos, todos visíveis na página."
  },
  /* 4 */
  {
    tema: "DOM: eventos",
    blocos: [
      { t: "p", v: "A variável `botao` referencia um botão da página. Qual instrução faz a função `enviar` ser executada quando o usuário clicar nele?" }
    ],
    op: [
      '`botao.appendChild("click", enviar);`',
      '`botao.addEventListener("click", enviar);`',
      '`botao.createElement("click", enviar);`',
      '`botao.getElementById("click", enviar);`',
      '`botao.textContent = enviar;`'
    ],
    r: 1,
    exp: "`addEventListener` recebe o nome do evento (`click`) e a função que deve ser chamada quando ele acontecer."
  },
  /* 5 */
  {
    tema: "DOM: eventos (saída de código)",
    blocos: [
      { t: "p", v: "Considere a marcação e o código executado após o carregamento do documento:" },
      { t: "code", v: '<button id="curtir">Curtir</button>' },
      { t: "code", v: `let curtidas = 10;
const curtir = document.getElementById("curtir") as HTMLButtonElement;

curtir.addEventListener("click", () => {
  curtidas = curtidas + 1;
  console.log(curtidas);
});` },
      { t: "p", v: "O usuário clica duas vezes no botão. O que o console exibe, em ordem?" }
    ],
    op: [
      "10 e 10",
      "10 e 11",
      "11 e 11",
      "1 e 2",
      "11 e 12"
    ],
    r: 4,
    exp: "`curtidas` começa em 10 e foi declarada fora da função, por isso o valor se mantém entre os cliques: primeiro 11, depois 12."
  },
  /* 6 */
  {
    tema: "DOM: inserir sem perder eventos",
    blocos: [
      { t: "p", v: "Uma `div` contém um botão que já possui um evento de clique registrado. É preciso acrescentar um parágrafo à `div` mantendo o botão funcionando. A forma adequada é:" }
    ],
    op: [
      "reescrever todo o conteúdo da `div` atribuindo um novo valor a `innerHTML`.",
      "apagar o botão e escrevê-lo novamente como texto dentro de `innerHTML`.",
      "criar o parágrafo com `createElement` e inseri-lo na `div` com `appendChild`.",
      "atribuir o texto do parágrafo ao `textContent` da `div`.",
      "remover a `div` da página e criar outra vazia no lugar."
    ],
    r: 2,
    exp: "`appendChild` acrescenta um nó sem reconstruir os que já existem, então o botão original e seu evento continuam ativos. Reescrever `innerHTML` ou `textContent` substitui os elementos filhos."
  },
  /* 7 */
  {
    tema: "DOM: campos de formulário",
    blocos: [
      { t: "p", v: "Considere o campo da página e o código executado após o carregamento do documento:" },
      { t: "code", v: '<input id="cidade" value="Olinda">' },
      { t: "code", v: `const campo = document.getElementById("cidade") as HTMLInputElement;

console.log(campo.value);` },
      { t: "p", v: "Qual é o resultado exibido no console?" }
    ],
    op: [
      "cidade",
      "Olinda",
      "HTMLInputElement",
      "input",
      "Nada é exibido, pois o usuário ainda não digitou."
    ],
    r: 1,
    exp: "A propriedade `value` devolve o conteúdo atual do campo. Como o atributo `value` já traz “Olinda”, esse é o valor exibido."
  },

  /* ===================== TypeScript e lógica ===================== */
  /* 8 */
  {
    tema: "Retorno antecipado (saída de código)",
    blocos: [
      { t: "p", v: "Observe a função e a chamada abaixo:" },
      { t: "code", v: `function taxaEntrega(bairro: string): number {
  if (bairro === "Centro") {
    return 5;
  }
  if (bairro === "Carmo") {
    return 8;
  }
  return 12;
}

console.log(taxaEntrega("Carmo"), taxaEntrega("Varadouro"));` },
      { t: "p", v: "Qual é o resultado exibido no console?" }
    ],
    op: [
      "8 12",
      "5 12",
      "8 8",
      "12 12",
      "5 8"
    ],
    r: 0,
    exp: "“Carmo” satisfaz a segunda condição e retorna 8. “Varadouro” não satisfaz nenhuma, então chega ao último `return`, que devolve 12."
  },
  /* 9 */
  {
    tema: "TypeScript: tipos",
    blocos: [
      { t: "p", v: "Analise o trecho em TypeScript:" },
      { t: "code", v: `let quantidade: number = 3;
quantidade = "três";` },
      { t: "p", v: "Ao verificar os tipos desse código, o que o compilador do TypeScript faz?" }
    ],
    op: [
      "A variável passa automaticamente a ser do tipo `string`.",
      "O texto é convertido para o número 3.",
      "A variável fica com o valor 0.",
      "O compilador ignora a segunda linha sem avisar.",
      "Aponta erro de tipo, pois um texto não pode ser atribuído a uma variável `number`."
    ],
    r: 4,
    exp: "O TypeScript verifica os tipos na compilação. Uma variável declarada como `number` não aceita um valor `string`."
  },
  /* 10 */
  {
    tema: "TypeScript: compilação",
    blocos: [
      { t: "p", v: "Sobre o uso de TypeScript em um projeto web, avalie as afirmações a seguir:" },
      { t: "ul", v: [
        "I. O comando `tsc` compila arquivos `.ts`, gerando arquivos JavaScript.",
        "II. Em um projeto TypeScript, o navegador executa o JavaScript gerado pela compilação, e não o arquivo `.ts`.",
        "III. A verificação de tipos ajuda a encontrar erros antes de o programa ser executado."
      ]},
      { t: "p", v: "É correto o que se afirma em:" }
    ],
    op: [
      "I, apenas",
      "I e II, apenas",
      "II e III, apenas",
      "I, II e III",
      "III, apenas"
    ],
    r: 3,
    exp: "As três estão corretas: o `tsc` gera JavaScript, é esse JavaScript que o navegador executa, e a checagem de tipos antecipa erros."
  },

  /* ===================== Código limpo ===================== */
  /* 11 */
  {
    tema: "Responsabilidade Única (SRP)",
    blocos: [
      { t: "p", v: "A função `emitirBoleto` calcula os juros, monta o arquivo PDF e registra a cobrança no banco de dados. Para respeitar o Princípio da Responsabilidade Única, deve-se:" }
    ],
    op: [
      "juntar a ela também o envio do boleto por e-mail.",
      "dividi-la em funções específicas, como `calcularJuros`, `gerarPdf` e `registrarCobranca`.",
      "trocar o nome da função por um mais curto.",
      "acrescentar comentários e manter tudo em uma única função.",
      "transformar todas as variáveis da função em variáveis globais."
    ],
    r: 1,
    exp: "Cálculo, geração de arquivo e gravação no banco mudam por motivos diferentes. Cada um deve ficar em sua própria função."
  },
  /* 12 */
  {
    tema: "Código limpo: nomes",
    blocos: [
      { t: "p", v: "Em uma revisão de código, qual declaração comunica com mais clareza que o valor representa o preço total de uma compra?" }
    ],
    op: [
      "`const x: number = 90;`",
      "`const pt: number = 90;`",
      "`const dado1: number = 90;`",
      "`const precoTotalCompra: number = 90;`",
      "`const variavel: number = 90;`"
    ],
    r: 3,
    exp: "Um nome descritivo revela a intenção e dispensa comentários. Abreviações e nomes genéricos obrigam o leitor a adivinhar."
  },

  /* ===================== Uso de IA ===================== */
  /* 13 */
  {
    tema: "IA: validação de código",
    blocos: [
      { t: "p", v: "Uma desenvolvedora pediu a um assistente de IA uma função que valida a senha de cadastro de um aplicativo. Antes de incorporá-la ao projeto, ela deve:" }
    ],
    op: [
      "copiar a função sem ler, pois a IA já realizou todos os testes.",
      "publicar a função e esperar que os usuários relatem falhas.",
      "ler e compreender o código, testá-lo com senhas válidas e inválidas e corrigir o que for necessário.",
      "apenas conferir se o editor aplicou as cores de sintaxe.",
      "pedir à própria IA que confirme e aceitar a resposta como garantia."
    ],
    r: 2,
    exp: "Quem integra o código responde por ele. É preciso entender, testar com diferentes entradas e ajustar antes de usar."
  },
  /* 14 */
  {
    tema: "IA: asserção e razão",
    blocos: [
      { t: "p", v: "Avalie as asserções a seguir e a relação proposta entre elas." },
      { t: "ul", v: [
        "I. Um código sugerido por IA deve ser testado antes de entrar no projeto.",
        "PORQUE",
        "II. Assistentes de IA podem ser instalados como extensões em editores de código."
      ]},
      { t: "p", v: "A respeito dessas asserções, assinale a alternativa correta:" }
    ],
    op: [
      "As asserções I e II são verdadeiras, e a II é uma justificativa correta da I.",
      "As asserções I e II são verdadeiras, mas a II não é uma justificativa correta da I.",
      "A asserção I é verdadeira, e a II é falsa.",
      "A asserção I é falsa, e a II é verdadeira.",
      "As asserções I e II são falsas."
    ],
    r: 1,
    exp: "As duas são verdadeiras, mas a forma de instalar a ferramenta não explica a necessidade de testes. O motivo para testar é que a sugestão pode conter erros."
  },
  /* 15 */
  {
    tema: "IA: proteção de dados",
    blocos: [
      { t: "p", v: "Um estagiário quer ajuda de um assistente de IA público para corrigir um relatório que contém nomes e CPFs de clientes. A conduta adequada é:" }
    ],
    op: [
      "remover ou substituir os dados pessoais por dados fictícios e seguir a política da empresa.",
      "enviar a planilha completa para que a resposta seja mais precisa.",
      "enviar os dados e apagar a conversa logo em seguida.",
      "enviar somente os CPFs, sem os nomes.",
      "enviar os dados fora do horário de expediente."
    ],
    r: 0,
    exp: "Dados pessoais não devem ser compartilhados com serviços sem autorização. Usar dados fictícios permite obter ajuda sem expor os clientes."
  },

  /* ===================== Git, README e publicação ===================== */
  /* 16 */
  {
    tema: "Deploy / Nuvem",
    blocos: [
      { t: "p", v: "Um estudante criou uma calculadora que funciona apenas no próprio computador. Para que um recrutador possa usá-la pelo navegador, ele deve:" }
    ],
    op: [
      "renomear a pasta do projeto.",
      "fazer um commit local, sem enviá-lo a lugar algum.",
      "salvar uma cópia do projeto em outra pasta do computador.",
      "compactar os arquivos e mantê-los na área de trabalho.",
      "publicá-la em um serviço de hospedagem em nuvem e compartilhar a URL gerada."
    ],
    r: 4,
    exp: "A hospedagem em nuvem coloca a aplicação em um endereço público, acessível por qualquer navegador. As outras ações não saem do computador."
  },
  /* 17 */
  {
    tema: "README",
    blocos: [
      { t: "p", v: "Em um README.md, o autor quer ensinar outra pessoa a rodar o projeto no computador dela. A informação indicada para essa seção é:" }
    ],
    op: [
      "as senhas pessoais do autor.",
      "os pré-requisitos e os comandos para instalar as dependências e iniciar o projeto.",
      "o conteúdo completo da pasta `node_modules`.",
      "a lista de todos os commits já feitos.",
      "uma cópia de todo o código-fonte."
    ],
    r: 1,
    exp: "Instruções de execução informam o que precisa estar instalado e quais comandos rodar. Credenciais e código completo não pertencem ao README."
  },
  /* 18 */
  {
    tema: "Publicação: afirmações",
    blocos: [
      { t: "p", v: "Sobre os cuidados com o repositório de um projeto, avalie as afirmações a seguir:" },
      { t: "ul", v: [
        "I. O arquivo `.env`, que guarda senhas, deve ser listado no `.gitignore`.",
        "II. Depois de clonar o repositório, o comando `npm install` baixa as dependências do projeto.",
        "III. O arquivo `package.json` deve ser apagado antes de o projeto ser publicado."
      ]},
      { t: "p", v: "É correto o que se afirma em:" }
    ],
    op: [
      "I e II, apenas",
      "I e III, apenas",
      "II e III, apenas",
      "III, apenas",
      "I, II e III"
    ],
    r: 0,
    exp: "I e II estão corretas. A III é falsa: o `package.json` descreve as dependências e os scripts do projeto, e é necessário para instalá-lo e compilá-lo."
  },
  /* 19 */
  {
    tema: "Git: fluxo de trabalho",
    blocos: [
      { t: "p", v: "Após corrigir um erro no código, qual sequência registra a alteração e a envia ao repositório remoto?" }
    ],
    op: [
      "`git push` → `git commit` → `git add`",
      "`git commit` → `git add` → `git push`",
      "`git clone` → `git init` → `git add`",
      "`git push` → `git add` → `git commit`",
      "`git add` → `git commit` → `git push`"
    ],
    r: 4,
    exp: "`git add` seleciona as alterações, `git commit` as registra no histórico local e `git push` as envia ao remoto."
  },
  /* 20 */
  {
    tema: "Deploy contínuo",
    blocos: [
      { t: "p", v: "Um serviço de nuvem está ligado ao repositório com implantação automática da branch `main`. Ao enviar um novo commit para essa branch com `git push`, espera-se que:" }
    ],
    op: [
      "o repositório remoto seja apagado.",
      "o histórico de commits seja zerado.",
      "o serviço construa e publique a nova versão automaticamente.",
      "o site fique no ar apenas no computador do desenvolvedor.",
      "seja obrigatório criar uma nova conta no serviço."
    ],
    r: 2,
    exp: "Na implantação contínua, o push na branch monitorada dispara o build e a publicação, sem etapas manuais."
  },

  /* ===================== Novas questões ===================== */
  /* 21 */
  {
    tema: "DOM: remover elemento",
    blocos: [
      { t: "p", v: "A variável `cartao` referencia um elemento que está na página e deve desaparecer dela. Qual instrução realiza essa remoção?" }
    ],
    op: [
      "`cartao.remove();`",
      "`cartao.appendChild(null);`",
      "`cartao.createElement(\"remove\");`",
      "`cartao.addEventListener(\"remove\");`",
      "`cartao.getElementById(\"cartao\");`"
    ],
    r: 0,
    exp: "O método `remove()` retira o próprio elemento da árvore do documento. As demais instruções criam, inserem, buscam ou registram eventos."
  },
  /* 22 */
  {
    tema: "DOM: classes CSS",
    blocos: [
      { t: "p", v: "Um elemento referenciado por `menu` precisa receber a classe CSS `aberto` sem perder as classes que já possui. A instrução adequada é:" }
    ],
    op: [
      "`menu.classList.add(\"aberto\");`",
      "`menu.textContent = \"aberto\";`",
      "`menu.id = \"aberto\";`",
      "`menu.classList.remove(\"aberto\");`",
      "`menu.appendChild(\"aberto\");`"
    ],
    r: 0,
    exp: "`classList.add` acrescenta uma classe preservando as existentes. `remove` faz o oposto, e alterar `id` ou `textContent` não mexe nas classes."
  },
  /* 23 */
  {
    tema: "DOM: evento de campo (saída de código)",
    blocos: [
      { t: "p", v: "Considere a marcação e o código executado após o carregamento do documento:" },
      { t: "code", v: '<input id="nome" value="Ana">\n<button id="ler">Ler</button>' },
      { t: "code", v: `const nome = document.getElementById("nome") as HTMLInputElement;
const ler = document.getElementById("ler") as HTMLButtonElement;

ler.addEventListener("click", () => console.log(nome.value));` },
      { t: "p", v: "O usuário apaga o texto do campo, digita “Bia” e clica no botão. O que o console exibe?" }
    ],
    op: [
      "Ana",
      "Bia",
      "nome",
      "HTMLInputElement",
      "Nada, pois o valor só é lido no carregamento da página."
    ],
    r: 1,
    exp: "`value` é lido no momento do clique, e não no carregamento. Nesse instante o campo contém “Bia”."
  },
  /* 24 */
  {
    tema: "TypeScript: tipos em funções",
    blocos: [
      { t: "p", v: "Analise o trecho em TypeScript:" },
      { t: "code", v: `function dobrar(n: number): number {
  return n * 2;
}

dobrar("5");` },
      { t: "p", v: "Ao verificar os tipos desse código, o que o compilador do TypeScript faz?" }
    ],
    op: [
      "O compilador converte \"5\" em número e a função retorna 10.",
      "Aponta erro de tipo, pois um `string` foi passado onde se espera `number`.",
      "A função retorna \"55\".",
      "O compilador ignora a chamada, pois ela não é atribuída a uma variável.",
      "A função retorna `undefined`."
    ],
    r: 1,
    exp: "O parâmetro foi declarado como `number`, e o TypeScript não aceita um `string` nessa posição. O erro aparece na compilação, antes da execução."
  },
  /* 25 */
  {
    tema: "TypeScript: laço (saída de código)",
    blocos: [
      { t: "p", v: "Observe o código abaixo:" },
      { t: "code", v: `const notas: number[] = [6, 8, 10];
let soma = 0;

for (const nota of notas) {
  soma += nota;
}

console.log(soma / notas.length);` },
      { t: "p", v: "Qual é o resultado exibido no console?" }
    ],
    op: [
      "24",
      "3",
      "10",
      "8",
      "6"
    ],
    r: 3,
    exp: "A soma é 6 + 8 + 10 = 24. Dividindo por 3 elementos, o resultado é 8."
  },
  /* 26 */
  {
    tema: "Código limpo: retorno antecipado",
    blocos: [
      { t: "p", v: "Uma função de cadastro possui vários `if` aninhados, um dentro do outro, para validar os dados. Para reduzir o aninhamento e facilitar a leitura, uma prática adequada é:" }
    ],
    op: [
      "colocar todas as condições em uma única linha, sem quebras.",
      "trocar os nomes das variáveis por letras isoladas.",
      "transformar os `if` em comentários.",
      "tratar primeiro os casos inválidos com `return` antecipado e deixar o fluxo normal no final.",
      "mover todo o código para variáveis globais."
    ],
    r: 3,
    exp: "O retorno antecipado (guard clause) encerra a função assim que um caso inválido é detectado, mantendo o código principal sem aninhamento."
  },
  /* 27 */
  {
    tema: "Código limpo: função com nome claro",
    blocos: [
      { t: "p", v: "Qual nome de função comunica com mais clareza que ela calcula o desconto de um pedido?" }
    ],
    op: [
      "`fazer()`",
      "`calc()`",
      "`processar()`",
      "`executar2()`",
      "`calcularDescontoPedido()`"
    ],
    r: 4,
    exp: "Funções devem ter nomes que indiquem a ação e o objeto. Nomes genéricos ou abreviados obrigam o leitor a abrir o código para entender o propósito."
  },
  /* 28 */
  {
    tema: "IA: autoria e responsabilidade",
    blocos: [
      { t: "p", v: "Uma equipe usa um assistente de IA para gerar partes de um sistema. Sobre a responsabilidade pelo código incorporado, é correto afirmar que:" }
    ],
    op: [
      "a responsabilidade é da ferramenta, pois ela produziu o código.",
      "a responsabilidade é de quem integrou e entregou o código ao projeto.",
      "ninguém responde, pois o código foi gerado automaticamente.",
      "a responsabilidade é do fabricante do editor de código.",
      "a responsabilidade termina assim que o código é copiado."
    ],
    r: 1,
    exp: "A IA é uma ferramenta de apoio. Quem aprova e integra o código responde pela qualidade, segurança e adequação do que entrega."
  },
  /* 29 */
  {
    tema: "Git: gitignore e segredos",
    blocos: [
      { t: "p", v: "Sobre o arquivo `.gitignore`, avalie as afirmações a seguir:" },
      { t: "ul", v: [
        "I. Ele indica arquivos e pastas que o Git não deve versionar.",
        "II. É adequado listar nele a pasta `node_modules` e o arquivo `.env`.",
        "III. Arquivos já enviados em commits anteriores desaparecem do histórico apenas por serem adicionados a ele."
      ]},
      { t: "p", v: "É correto o que se afirma em:" }
    ],
    op: [
      "I, apenas",
      "II e III, apenas",
      "I e II, apenas",
      "III, apenas",
      "I, II e III"
    ],
    r: 2,
    exp: "I e II estão corretas. A III é falsa: o `.gitignore` só impede que arquivos ainda não versionados sejam rastreados, e não apaga o que já está no histórico."
  },
  /* 30 */
  {
    tema: "Deploy: URL pública e README",
    blocos: [
      { t: "p", v: "Ao publicar um projeto em nuvem, o estudante deseja facilitar a avaliação por um recrutador. Qual ação contribui mais para isso?" }
    ],
    op: [
      "informar no README o link da versão publicada, junto à descrição do projeto.",
      "manter o link apenas em uma conversa privada.",
      "deixar o repositório sem nenhuma documentação.",
      "enviar o projeto compactado por e-mail, sem link.",
      "remover o projeto da nuvem após a entrega."
    ],
    r: 0,
    exp: "O link no README leva o avaliador direto à aplicação em funcionamento, e a descrição explica o que ela faz."
  }
];
