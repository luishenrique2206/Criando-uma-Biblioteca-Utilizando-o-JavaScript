// Comunicação entre o usuário e o terminal
const readline = require('readline');

// Cria a interface de entrada/saída
const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

// Função para criar um novo livro com ID automático
let proximoId = 1;

function criarLivro(titulo, autor, anoPublicacao, genero, disponivel) {
  return {
    id: proximoId++,
    titulo,
    autor,
    anoPublicacao,
    genero,
    disponivel,
    emprestado: !disponivel // se não estiver disponível, está emprestado
  };
}

// Biblioteca inicial dos livros
let acervo = [
  criarLivro(
      "Harry Potter e a Pedra Filosofal", 
      "J. K. Rowling", 
      1997, 
      "Ação", 
      true
    ),
  criarLivro(
      "O Tempo e o Vento: O Continente", 
      "Érico Veríssimo", 
      1949, 
      "Romance", 
      true
    ),
  criarLivro(
      "Autonomous", 
      "Annalee Newitz", 
      2017, 
      "Romance", 
      true
    )
];

// Funções do sistema 

// Listar os livros
function listarLivros() {
  console.log("\n LISTA DE LIVROS ");
  console.log("-----------------------------");
  acervo.forEach(livro => {
    console.log(`Título: ${livro.titulo}`);
    console.log(`Autor: ${livro.autor}`);
    console.log(`Ano: ${livro.anoPublicacao}`);
    console.log(`Gênero: ${livro.genero}`);
    console.log(`Disponível: ${livro.disponivel ? "Sim" : "Não"}`);
    console.log(`ID: ${livro.id}`);
    console.log('-----------------------------');
  });
}

// Função para Adicionar um Novo Livro
function adicionarLivro(titulo, autor, anoPublicacao, genero) {
  const novoLivro = criarLivro(titulo, autor, anoPublicacao, genero, true);
  acervo.push(novoLivro);
  console.log(`\n Livro "${titulo}" adicionado com sucesso!`);
}

// Função para Buscar um Livro por Título
function buscarLivroPorTitulo(titulo) {
  const resultado = acervo.filter(l =>
    l.titulo.toLowerCase().includes(titulo.toLowerCase())
  );
  if (resultado.length > 0) {
    console.log("\n Resultado da busca:");
    resultado.forEach(l => {
      console.log(`${l.titulo} (${l.autor}) - ${l.disponivel ? "Disponível" : "Emprestado"}`);
    });
  } else {
    console.log(" Nenhum livro encontrado com esse título.");
  }
}

// Função para Emprestar um Livro
function emprestarLivro(titulo) {
  const livro = acervo.find(l => l.titulo.toLowerCase() === titulo.toLowerCase());
  if (livro) {
    if (!livro.disponivel) {
      console.log(`\n O livro "${livro.titulo}" no momento não esta disponivel para a leitura.`);
    } else {
      livro.disponivel = false;
      livro.emprestado = true;
      console.log(`\nVocê retirou o livro "${livro.titulo}" para realizar a leitura.`);
    }
  } else {
    console.log(" Livro não encontrado.");
  }
}

// Função para Devolver um Livro
function devolverLivro(titulo) {
  const livro = acervo.find(l => l.titulo.toLowerCase() === titulo.toLowerCase());
  if (livro && livro.emprestado) {
    livro.disponivel = true;
    livro.emprestado = false;
    console.log(`\n O Livro "${livro.titulo}" foi devolvido com sucesso a Biblioteca!`);
  } else {
    console.log(" Livro não encontrado ou já está disponível.");
  }
}

// Função para Remover um Livro por ID
function removerLivro(id) {
  const indice = acervo.findIndex(l => l.id === id);
  if (indice !== -1) {
    const livroRemovido = acervo.splice(indice, 1)[0];
    console.log(`\n️ O Livro "${livroRemovido.titulo}"com o (ID: ${id}) removido com sucesso!`);
  } else {
    console.log(" Nenhum livro encontrado com esse ID.");
  }
}

// Função para Listar Livros Disponíveis
function listarLivrosDisponiveis() {
  const disponiveis = acervo.filter(livro => livro.disponivel);
  if (disponiveis.length === 0) {
    console.log("\n Nenhum Livro Disponível no Momento.");
  } else {
    console.log("\n Livros Disponiveis no Momento:");
    disponiveis.forEach(livro => console.log(`- ${livro.titulo} (${livro.autor})`));
  }
}

// Função para Listar os Livros Emprestados
function listarLivrosEmprestados() {
  const emprestados = acervo.filter(livro => livro.emprestado);
  if (emprestados.length === 0) {
    console.log("\n Nenhum Livro Emprestado no Momento.");
  } else {
    console.log("\n Livro(s) Emprestado(s):");
    emprestados.forEach(livro => console.log(`- ${livro.titulo} (${livro.autor})`));
  }
}

// Função para Contar Livros por Gênero
function contarLivrosPorGenero() {
  const contagem = {};
  acervo.forEach(livro => {
    contagem[livro.genero] = (contagem[livro.genero] || 0) + 1;
  });

  console.log("\n CONTAGEM DE LIVROS POR GÊNERO:");
  for (const genero in contagem) {
    console.log(`- ${genero}: ${contagem[genero]} livro(s)`);
  }
}

// Função para Mostra o Menu da Biblioteca
function menuBiblioteca() {
  console.log(`
=============================
     MENU DA BIBLIOTECA
=============================
O que você deseja fazer? \n 
1  Ver Todos os Livros da Biblioteca
2  Pesquisar um Livro por Título
3  Adicionar um Novo Livro
4  Retirar um Livro para a Leitura
5  Listar os Livros Disponíveis
6  Listar os Livros Emprestados
7  Contar os Livros por Gênero
8  Remover um Livro da Biblioteca por ID
9  Devolver um Livro
0  Sair
`);
  rl.question(" Escolha uma opção: ", opcao => {
    switch (opcao) {
      case "1":
        listarLivros();
        return menuBiblioteca();

      case "2":
        rl.question("Digite o título do livro para buscar: ", titulo => {
          buscarLivroPorTitulo(titulo);
          menuBiblioteca();
        });
        break;

      case "3":
        rl.question("Título: ", titulo => {
          rl.question("Autor: ", autor => {
            rl.question("Ano de publicação: ", ano => {
              rl.question("Gênero: ", genero => {
                adicionarLivro(titulo, autor, ano, genero);
                menuBiblioteca();
              });
            });
          });
        });
        break;

      case "4":
        rl.question("Digite o título do livro para realizar a leitura: ", titulo => {
          emprestarLivro(titulo);
          menuBiblioteca();
        });
        break;

      case "5":
        listarLivrosDisponiveis();
        menuBiblioteca();
        break;

      case "6":
        listarLivrosEmprestados();
        menuBiblioteca();
        break;

      case "7":
        contarLivrosPorGenero();
        menuBiblioteca();
        break;

      case "8":
        rl.question("Digite o ID do livro que deseja remover da biblioteca: ", id => {
          removerLivro(Number(id));
          menuBiblioteca();
        });
        break;

      case "9":
        rl.question("Digite o título do livro a ser devolvido a bilbioteca: ", titulo => {
          devolverLivro(titulo);
          menuBiblioteca();
        });
        break;

      case "0":
        console.log("\n Obrigado por visitar a biblioteca!");
        rl.close();
        break;

      default:
        console.log("\nOpção inválida, tente novamente!");
        menuBiblioteca();
        break;
    }
  });
}

// Menu da Biblioteca para Inicio do Programa
menuBiblioteca();