/**
 * Local development stand-in for public/api/lead.php (Vite's dev server cannot run PHP).
 * Applies the same validation, honeypot, timing and duplicate checks, and appends each
 * accepted enquiry to .dev-leads/leads.jsonl so forms genuinely submit during development.
 * Only registered for `vite` (serve) — production uses the PHP endpoint on Hostinger.
 */
import type { Plugin } from 'vite';
import { appendFileSync, existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { leadPayloadSchema } from '../src/services/leadSchema';
import { buildEstimatorLabels } from '../src/config/estimatorLabels';

const MIN_FILL_MS = 2500;

export function devLeadApi(): Plugin {
  const dir = path.resolve('.dev-leads');
  const file = path.join(dir, 'leads.jsonl');
  return {
    name: 'metaspaces-dev-lead-api',
    apply: 'serve',
    configureServer(server) {
      server.middlewares.use('/api/lead.php', (req, res) => {
        const send = (status: number, body: object) => {
          res.statusCode = status;
          res.setHeader('Content-Type', 'application/json');
          res.end(JSON.stringify(body));
        };
        if (req.method !== 'POST') return send(405, { ok: false, error: 'Method not allowed' });
        let raw = '';
        req.on('data', (c) => { raw += c; if (raw.length > 20_000) req.destroy(); });
        req.on('end', () => {
          let json: unknown;
          try { json = JSON.parse(raw); } catch { return send(400, { ok: false, error: 'Invalid request' }); }
          const parsed = leadPayloadSchema.safeParse(json);
          if (!parsed.success) return send(422, { ok: false, error: 'Please check the highlighted fields', fields: parsed.error.flatten().fieldErrors });
          const lead = parsed.data;
          if (lead.website) return send(200, { ok: true, id: 'ignored' }); // bots get a quiet success
          if (Date.now() - lead.startedAt < MIN_FILL_MS) return send(429, { ok: false, error: 'That was quick — please try again in a moment.' });
          if (!existsSync(dir)) mkdirSync(dir, { recursive: true });
          if (existsSync(file) && readFileSync(file, 'utf8').includes(`"idempotencyKey":"${lead.idempotencyKey}"`)) {
            return send(200, { ok: true, id: lead.idempotencyKey, duplicate: true });
          }
          appendFileSync(file, JSON.stringify({ receivedAt: new Date().toISOString(), ...lead }) + '\n');
          server.config.logger.info(`[dev-lead-api] stored ${lead.formType} enquiry from ${lead.source}`);

          // Customer estimate email: production sends it from api/estimate-email.php.
          // In development nothing is sent — a text preview is written instead.
          let emailed: boolean | undefined;
          const d = lead.estimate?.details;
          if (lead.formType === 'estimate' && d && lead.email) {
            const L = buildEstimatorLabels();
            const lakh = (v: number) => (v >= 1e5 ? `₹${(v / 1e5).toFixed(2).replace(/\.?0+$/, '')} L` : `₹${(Math.round(v / 1000) * 1000).toLocaleString('en-IN')}`);
            const rows = d.lines.map((l) => {
              const label =
                l.id === 'base' ? `${L.baseLabel} · ${L.configurations[d.configuration]}`
                : l.id === 'finish' ? `${L.finishes[d.finish]} finish${l.max > 0 ? ' adjustment' : ''}`
                : (L.spaces as Record<string, string>)[l.id] ?? (L.features as Record<string, string>)[l.id] ?? '?';
              return `- ${label}${l.quantity && l.quantity > 1 ? ` × ${l.quantity}` : ''}: ${l.max > 0 ? `${lakh(l.min)} – ${lakh(l.max)}` : 'Included'}`;
            });
            const preview = [
              `To: ${lead.email}`,
              `Subject: Your Metaspaces interior estimate: ${lakh(lead.estimate!.min)} – ${lakh(lead.estimate!.max)}`,
              '',
              `Hi ${lead.name.split(' ')[0]},`,
              `${L.propertyTypes[d.propertyType]} · ${L.configurations[d.configuration]} · ${L.finishes[d.finish]} finish`,
              ...rows,
            ].join('\n');
            const emailsDir = path.join(dir, 'emails');
            mkdirSync(emailsDir, { recursive: true });
            writeFileSync(path.join(emailsDir, `${lead.idempotencyKey}.txt`), preview);
            server.config.logger.info(`[dev-lead-api] customer estimate email preview → .dev-leads/emails/${lead.idempotencyKey}.txt`);
            emailed = true;
          }
          send(200, { ok: true, id: lead.idempotencyKey, emailed });
        });
      });
    },
  };
}
