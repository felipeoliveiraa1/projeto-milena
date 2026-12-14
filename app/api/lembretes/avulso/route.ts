import type { NextRequest } from "next/server";
import {
  agoraEmSaoPaulo,
  clienteAdmin,
  configurarWebPush,
  enviar,
  ErroDeConfiguracao,
  inscricaoValida,
  segredoConfere,
  type Inscricao,
} from "@/lib/push-servidor";

/**
 * Uma mensagem fora da agenda, mandada na hora para os aparelhos inscritos —
 * "manda uma mensagem já agora". Usa a mesma senha do agendador
 * (`Authorization: Bearer CRON_SECRET`), então só sai de quem cuida do app.
 *
 * POST { "titulo": "…", "texto": "…" }
 *
 * Não grava nada e não mexe na agenda: a mensagem das 15h sai do mesmo jeito.
 */

export const runtime = "nodejs";
export const dynamic = "force-dynamic";
export const maxDuration = 30;

const TITULO_MAX = 80;
const TEXTO_MAX = 400;

/**
 * Aqui o atraso não estraga o recado (não é hora de remédio): com o celular
 * desligado ou sem internet, o serviço guarda por até 12 horas.
 */
const VALE_POR_SEGUNDOS = 12 * 60 * 60;

function resposta(status: number, corpo: unknown): Response {
  return Response.json(corpo, { status, headers: { "Cache-Control": "no-store" } });
}

function textoLimpo(valor: unknown, max: number): string | null {
  if (typeof valor !== "string") return null;
  const t = valor.trim();
  return t.length > 0 && t.length <= max ? t : null;
}

export async function POST(req: NextRequest): Promise<Response> {
  if (!process.env.CRON_SECRET) return resposta(500, { erro: "falta CRON_SECRET no servidor" });
  if (!segredoConfere(req.headers.get("authorization"))) {
    return resposta(401, { erro: "não autorizado" });
  }

  const corpo = (await req.json().catch(() => null)) as {
    titulo?: unknown;
    texto?: unknown;
  } | null;
  const titulo = textoLimpo(corpo?.titulo, TITULO_MAX);
  const texto = textoLimpo(corpo?.texto, TEXTO_MAX);
  if (!titulo || !texto) {
    return resposta(400, {
      erro: `mande titulo (até ${TITULO_MAX} letras) e texto (até ${TEXTO_MAX})`,
    });
  }

  try {
    const db = clienteAdmin();
    configurarWebPush();
    const { data: linhas, error } = await db
      .from("push_subscriptions")
      .select("endpoint, p256dh, auth");
    if (error) throw new Error(`push_subscriptions: ${error.message}`);
    const inscricoes = (linhas ?? []).filter(inscricaoValida) as Inscricao[];

    const agora = agoraEmSaoPaulo();
    const resultados = await Promise.all(
      inscricoes.map((sub) =>
        enviar(
          sub,
          { title: titulo, body: texto, tag: `avulso|${agora.data}|${agora.hora}`, url: "/" },
          VALE_POR_SEGUNDOS,
        ),
      ),
    );
    const quantos = (r: (typeof resultados)[number]) => resultados.filter((x) => x === r).length;
    // Inscrição vencida fica para a limpeza do disparo normal.
    return resposta(200, {
      agora: { data: agora.data, hora: agora.hora },
      assinaturas: inscricoes.length,
      enviados: quantos("ok"),
      erros: quantos("erro"),
      expiradas: quantos("expirada"),
    });
  } catch (e) {
    if (e instanceof ErroDeConfiguracao) return resposta(500, { erro: e.message });
    console.error("[lembretes avulso]", e instanceof Error ? e.message : e);
    return resposta(500, { erro: "falha ao mandar a mensagem — veja o log da função" });
  }
}
