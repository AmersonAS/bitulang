# Bitulang (modelo do Bitu · Nível 6)

Uma linguagem de programação minúscula, feita por você: um **lexer**, um **parser com precedência**, um **interpretador** e um **compilador para JavaScript**. Complete `src/bitulang.mjs` até os testes de `test/contrato.test.mjs` passarem:

```
node --test
```

A cada `git push`, o GitHub Actions roda os mesmos testes (aba **Actions**). O Bitu lê o resultado pela API pública do GitHub.

## A linguagem
```
seja x = 2 + 3 * 4
mostre x
mostre (x + 1) / 3
```
Cada linha é `seja nome = expressão` (guarda um valor) ou `mostre expressão` (mostra o valor). Linhas em branco são ignoradas. Expressões têm números, nomes, `+ - * /` e parênteses; `*` e `/` vêm antes de `+` e `-`.

## Contrato
1. `tokenizar(linha)` devolve fichas `{ tipo, valor }`: `"palavra"` (`seja`, `mostre`), `"nome"`, `"numero"` (o `valor` é um número) e `"op"` (`+ - * / = ( )`). Caractere desconhecido lança `Error` com o caractere na mensagem.
2. `interpretar(programa)` roda o programa (texto com várias linhas) e devolve a lista de textos mostrados. Nome que não existe lança `Error` com `O nome "y" não existe`.
3. `compilar(programa)` devolve **código JavaScript** (`let x = ...;` e `console.log(...);`). Rodar esse código deve mostrar exatamente o que `interpretar` devolve.

## Antes de entregar
- [ ] Os testes passam (Actions verde).
- [ ] O README tem a gramática e pelo menos 3 exemplos.
- [ ] Nenhuma chave ou senha no repositório.
