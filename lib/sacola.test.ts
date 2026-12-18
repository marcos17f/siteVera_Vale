import { describe, expect, test } from "vitest";
import { reconciliar } from "./cart";
import { catalogoParaReconciliar, faltaTamanho, linhaDe } from "./sacola";

describe("sacola sobre o catálogo", () => {
  test("linhaDe copia nome e preço do catálogo", () => {
    expect(linhaDe("anel-solitario", "Aro 16")).toEqual({
      id: "anel-solitario", nome: "Solitário Moissanite", preco: 299.9, tamanho: "Aro 16", qtd: 1,
    });
  });

  test("linhaDe sem medida deixa o tamanho indefinido (escolhe-se na sacola)", () => {
    expect(linhaDe("anel-solitario").tamanho).toBeUndefined();
    expect(linhaDe("colar-riviere")).toMatchObject({ tamanho: undefined, qtd: 1 });
  });

  test("linhaDe com id desconhecido lança", () => {
    expect(() => linhaDe("zzz")).toThrow();
  });

  test("faltaTamanho devolve só quem tem opções e está sem medida", () => {
    const sem = linhaDe("anel-solitario");
    const com = linhaDe("anel-citrino", "Aro 14");
    const colar = linhaDe("colar-riviere");
    expect(faltaTamanho([sem, com, colar]).map((l) => l.id)).toEqual(["anel-solitario"]);
  });

  test("catalogoParaReconciliar permite reconciliar linhas salvas", () => {
    const ok = linhaDe("anel-solitario", "Aro 16");
    const velha = { ...ok, nome: "Nome antigo", preco: 1 };
    expect(reconciliar([velha], catalogoParaReconciliar())).toEqual([ok]);
    expect(reconciliar([{ ...ok, tamanho: "Aro 99" }], catalogoParaReconciliar())).toEqual([]);
    expect(reconciliar([{ ...ok, id: "saiu-do-catalogo" }], catalogoParaReconciliar())).toEqual([]);
  });
});
