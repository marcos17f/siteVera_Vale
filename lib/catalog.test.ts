import { existsSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, test } from "vitest";
import {
  WHATSAPP, allProducts, brl, byId, campanha, categories, cover, elasUsam, heroVideo,
  looks, poster, sizeOptions, waLink,
} from "../data/catalog";
import { ATENDIMENTO, cuidados, depoimentos, faq, moissanite } from "../data/conteudo";

const noDisco = (caminho: string) => existsSync(join(process.cwd(), "public", caminho));

describe("helpers do catálogo", () => {
  test("sizeOptions lê os formatos de medida", () => {
    const p = (sizes?: string) => ({ ...allProducts[0], sizes });
    expect(sizeOptions(p("Aro 14/Aro 16"))).toEqual(["Aro 14", "Aro 16"]);
    expect(sizeOptions(p("16 cm/18 cm"))).toEqual(["16 cm", "18 cm"]);
    expect(sizeOptions(p("Tamanho único"))).toEqual(["Único"]);
    expect(sizeOptions(p(undefined))).toEqual([]);
  });

  test("brl formata em reais e Consulte quando não há preço", () => {
    expect(brl(289.9).replace(/ /g, " ")).toBe("R$ 289,90");
    expect(brl(undefined)).toBe("Consulte");
  });

  test("waLink preserva & e acentos", () => {
    const url = waLink("Olá & ção #1");
    expect(url.startsWith(`https://wa.me/${WHATSAPP}?text=`)).toBe(true);
    expect(decodeURIComponent(url.split("?text=")[1])).toBe("Olá & ção #1");
  });

  test("poster troca .mp4 por .jpg e byId lança para id desconhecido", () => {
    expect(poster("/media/hero/h1.mp4")).toBe("/media/hero/h1.jpg");
    expect(() => byId("zzz")).toThrow();
  });
});

describe("integridade dos dados", () => {
  test("toda peça tem categoria válida, preço e id único", () => {
    const ids = categories.map((c) => c.id as string);
    for (const p of allProducts) {
      expect(ids, p.id).toContain(p.cat);
      expect(p.price, p.id).toBeGreaterThan(0);
    }
    expect(new Set(allProducts.map((p) => p.id)).size).toBe(allProducts.length);
    expect(categories.map((c) => c.id)).toEqual(["colares", "brincos", "aneis", "pulseiras", "moissanite"]);
  });

  test("anéis têm aro e as demais joias não exigem medida", () => {
    for (const p of allProducts.filter((x) => x.cat === "aneis")) expect(sizeOptions(p).length, p.id).toBeGreaterThan(1);
    expect(sizeOptions(byId("colar-riviere"))).toEqual([]);
  });

  test("todo look junta 2+ peças que existem e tem capa no disco", () => {
    expect(looks.length).toBeGreaterThan(0);
    for (const l of looks) {
      expect(noDisco(l.cover), l.cover).toBe(true);
      expect(l.pieces.length, l.id).toBeGreaterThanOrEqual(2);
      for (const id of l.pieces) expect(() => byId(id)).not.toThrow();
    }
  });

  test("toda mídia referenciada existe em public/", () => {
    const arquivos = [...allProducts.flatMap((p) => p.imgs), ...campanha, ...elasUsam, heroVideo, poster(heroVideo)];
    for (const a of arquivos) expect(noDisco(a), a).toBe(true);
    for (const p of allProducts) expect(cover(p), p.id).toBeTruthy();
  });
});

describe("conteúdo", () => {
  test("cuidados, dúvidas, moissanite e atendimento têm texto", () => {
    expect(cuidados.length).toBeGreaterThanOrEqual(5);
    for (const c of cuidados) { expect(c.titulo.trim()).not.toBe(""); expect(c.texto.trim()).not.toBe(""); }
    expect(faq.length).toBeGreaterThanOrEqual(4);
    for (const f of faq) { expect(f.pergunta.trim()).not.toBe(""); expect(f.resposta.trim()).not.toBe(""); }
    expect(moissanite.pontos.length).toBeGreaterThanOrEqual(4);
    expect(ATENDIMENTO.texto.trim()).not.toBe("");
  });

  test("afirmações sobre a moissanite são atribuídas à loja, não ditas como fato", () => {
    expect(moissanite.intro.startsWith("Segundo a loja")).toBe(true);
  });

  test("dúvidas não inventam garantia, prazo ou política", () => {
    const texto = faq.map((f) => `${f.pergunta} ${f.resposta}`).join(" ").toLowerCase();
    for (const palavra of ["garantia", "prazo", "dias úteis", "reembolso", "devolução"]) expect(texto).not.toContain(palavra);
  });

  test("depoimentos, quando existem, são texto com autora e sem imagem", () => {
    for (const d of depoimentos) { expect(d.texto.trim()).not.toBe(""); expect(d.autora.trim()).not.toBe(""); }
    expect(existsSync(join(process.cwd(), "public", "media", "depoimentos"))).toBe(false);
  });
});
