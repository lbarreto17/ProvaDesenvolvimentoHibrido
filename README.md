# Catalogo - Prova A2 de Desenvolvimento Hibrido

App Expo herdado de outra equipe. Ele lista produtos da API https://dummyjson.com/products,
mostra o detalhe de cada produto com avaliacoes salvas no Firebase (Firestore) e permite favoritar.
A equipe saiu e o app nao roda mais.

## Aluno

- Nome: Lucas José Monteiro Sales Barreto
- Matricula: 1250115643

## Como rodar

```bash
npm install
npx expo start
```

Depois abra no navegador (tecla `w`), no emulador Android (tecla `a`) ou no Expo Go pelo QR Code.

## Questao 1 - Defeitos que impediam o app de funcionar

| Arquivo | O que estava errado | Como corrigi |
|---|---|---|
| App.js | Importacao do arquivo ProdutoScreen, que nao existe no projeto. | Corrigi a importacao para DetalheScreen e atualizei o componente na navegacao. |
| App.js | Ausencia do FavoritosProvider, fazendo com que o contexto retornasse null. | Importei o FavoritosProvider e envolvi o sistema de navegacao com ele. |
| ListaScreen.js | O parametro id enviado era diferente do produtoId esperado pela tela de detalhes. | Alterei o parametro da navegacao para produtoId. |

## Questao 2 - Integracao com Firebase Firestore

- Criei um projeto no Firebase.
- Configurei o banco de dados Cloud Firestore.
- Criei a colecao avaliacoes.
- Cadastrei dois documentos de avaliacao para o produto de ID 1, contendo os campos produtoId, nota e comentario.
- Configurei as regras de seguranca para permitir a leitura das avaliacoes e impedir gravacoes pelos clientes.
- Testei a integracao e confirmei que as duas avaliacoes, suas notas e comentarios aparecem corretamente na tela de detalhes do produto.

- ID do meu projeto Firebase: provadesenvolvimentohibrido

## Questao 3 - Separacao das configuracoes do Firebase

- Criei o arquivo src/services/firebaseConfig.js para armazenar as configuracoes do Firebase.
- Removi as configuracoes que estavam diretamente no arquivo firebase.js.
- Alterei o firebase.js para importar as configuracoes do arquivo separado.
- Adicionei o arquivo src/services/firebaseConfig.js ao .gitignore para evitar seu envio ao repositorio.
- Verifiquei no GitHub Desktop que o arquivo de configuracao nao estava entre os arquivos a serem versionados.
- Testei a conexao com o Firebase e confirmei seu funcionamento.

## Questao 4 - Problemas escondidos

| Arquivo | Problema | Risco | Como corrigi |
|---|---|---|---|
| src/services/sessao.js | Armazenamento do token de sessao no AsyncStorage. | Exposicao de dados sensiveis devido a ausencia de armazenamento criptografado. | Substitui pelo Expo SecureStore no Android e iOS, utilizando armazenamento temporario em memoria na plataforma web. |
| src/screens/DetalheScreen.js | Utilizacao do setInterval sem encerramento. | Acumulo de requisicoes, consumo desnecessario de recursos e perda de desempenho. | Armazenei o identificador do intervalo e utilizei clearInterval na funcao de limpeza do useEffect. |

## Questao 5 - Tratamento de erros e carregamento

- Adicionei a verificacao das respostas HTTP no arquivo api.js.
- Implementei o tratamento de erros utilizando try, catch e finally.
- Adicionei indicadores de carregamento com ActivityIndicator.
- Implementei mensagens de erro na listagem e na tela de detalhes dos produtos.
- Adicionei o botao Tentar novamente para repetir requisicoes que falharam.
- Implementei o tratamento independente de erros na consulta das avaliacoes do Firebase.
- Preservei o encerramento do intervalo de atualizacao ao sair da tela de detalhes.
- Simulei a ausencia de conexao com a internet e confirmei o funcionamento das mensagens de erro e da nova tentativa.