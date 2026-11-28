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

## Questao 2 - Avaliacoes no Firebase

- ID do meu projeto Firebase:

## Questao 4 - Problemas escondidos

| Arquivo | Problema | Risco | Como corrigi |
|---|---|---|---|
| | | | |
