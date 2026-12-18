import { readFileSync, readdirSync, statSync } from "node:fs";
import { join } from "node:path";
import { expect, test } from "vitest";

// O site nasceu de outros dois; nada da marca, do local ou do contato deles pode vazar para a Vera Vale.
// A lista fica codificada (base64) para este arquivo não repetir esses nomes em texto aberto.
const CODIFICADOS = ["YmVhdHJpY2U=","dHJpY2N5","dHJpY8O0","dHJpY29cYg==","Ym9tIGplc3Vz","X2xvamFiZWF0cmljZQ==","NTUxNzk5NzcyMTU5Mg==","OTk3NzItPzE1OTI=","ZGFuaWVsYQ==","cGVyZmlsXC53ZWJw"];
const PROIBIDO = new RegExp(CODIFICADOS.map((c) => Buffer.from(c, "base64").toString("utf8")).join("|"), "i");
const RAIZES = ["app", "components", "data", "lib", "scripts", "docs", "README.md"];
const TEXTO = /\.(tsx?|css|json|cjs|mjs|md)$/;

const arquivos = (caminho: string): string[] => {
  if (!statSync(caminho).isDirectory()) return TEXTO.test(caminho) ? [caminho] : [];
  return readdirSync(caminho).flatMap((nome) => arquivos(join(caminho, nome)));
};

test("nenhum arquivo cita a marca, o local ou o contato dos sites de origem", () => {
  const achados = RAIZES.flatMap(arquivos)
    .filter((f) => !f.endsWith("marca.test.ts"))
    .filter((f) => PROIBIDO.test(readFileSync(f, "utf8")));
  expect(achados).toEqual([]);
});
