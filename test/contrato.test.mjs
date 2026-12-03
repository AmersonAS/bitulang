import { test } from "node:test";
import assert from "node:assert/strict";
import { tokenizar, interpretar, compilar } from "../src/bitulang.mjs";

test("tokenizar: seja x = 1 + 2", () => assert.deepEqual(tokenizar("seja x = 1 + 2"), [
  { tipo: "palavra", valor: "seja" }, { tipo: "nome", valor: "x" }, { tipo: "op", valor: "=" },
  { tipo: "numero", valor: 1 }, { tipo: "op", valor: "+" }, { tipo: "numero", valor: 2 }]));
test("tokenizar: números com vírgula decimal de ponto e parênteses", () => assert.deepEqual(tokenizar("mostre (3.5*y)"), [
  { tipo: "palavra", valor: "mostre" }, { tipo: "op", valor: "(" }, { tipo: "numero", valor: 3.5 }, { tipo: "op", valor: "*" }, { tipo: "nome", valor: "y" }, { tipo: "op", valor: ")" }]));
test("tokenizar: caractere desconhecido dá erro com o caractere", () => assert.throws(() => tokenizar("seja x = 1 @ 2"), /@/));

test("interpretar: a precedência respeita * antes de +", () => assert.deepEqual(interpretar("seja x = 2 + 3 * 4\nmostre x"), ["14"]));
test("interpretar: parênteses mudam a ordem", () => assert.deepEqual(interpretar("mostre (2 + 3) * 4"), ["20"]));
test("interpretar: divisão e subtração", () => assert.deepEqual(interpretar("mostre 7 / 2\nmostre 10 - 4 - 3"), ["3.5", "3"]));
test("interpretar: nomes e linhas em branco", () => assert.deepEqual(interpretar("seja a = 5\n\nseja b = a * 2\nmostre a + b\n"), ["15"]));
test("interpretar: nome que não existe dá erro claro", () => assert.throws(() => interpretar("mostre y + 1"), /O nome \"y\" não existe/));

function rodarCompilado(programa) { const saida = []; new Function("console", compilar(programa))({ log: v => saida.push(String(v)) }); return saida; }
for (const p of ["seja x = 2 + 3 * 4\nmostre x", "mostre (2 + 3) * 4\nmostre 7 / 2", "seja a = 5\nseja b = a * 2\nmostre a + b\nmostre (a + b) / 3"])
  test("compilar: o JavaScript gerado mostra o mesmo que o interpretador: " + JSON.stringify(p), () => assert.deepEqual(rodarCompilado(p), interpretar(p)));
test("compilar gera let e console.log", () => { const js = compilar("seja x = 1\nmostre x"); assert.match(js, /let x\s*=/); assert.match(js, /console\.log\(/); });
