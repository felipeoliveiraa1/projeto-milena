"use client";

import { Quote } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { useDia } from "@/components/day-context";
import { fraseDeHoje } from "@/lib/lembretes";
import { usePreferencias } from "@/lib/settings";

/**
 * A mesma mensagem da notificação das 15h, inteira: a tela bloqueada corta o
 * texto, e o toque no aviso abre aqui. Os dias que faltam já estão na contagem
 * regressiva, logo acima. Lançando um dia que passou, não aparece.
 */
export function FraseDoDia() {
  const { prefs, carregando } = usePreferencias();
  const { data, ehHoje } = useDia();
  if (carregando || !ehHoje) return null;
  const frase = fraseDeHoje(prefs, data);
  if (!frase) return null;
  return (
    <Card className="border-plum/15 bg-plum-soft/40">
      <CardContent className="flex items-start gap-3 p-5">
        <Quote className="mt-0.5 h-4.5 w-4.5 shrink-0 text-plum" aria-hidden />
        <div className="min-w-0">
          <p className="eyebrow text-plum/70">Mensagem do dia</p>
          <p className="font-display mt-1.5 text-xl leading-snug text-ink">{frase.texto}</p>
        </div>
      </CardContent>
    </Card>
  );
}
