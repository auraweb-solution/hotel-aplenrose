import { Check } from 'lucide-react';

const tiers = [
{
  name: 'Basis',
  price: '49 €',
  unit: '/ Monat',
  for: 'Ferienwohnungen & kleine Gastgeber bis 5 Einheiten',
  features: ['Hotelseite im eigenen Design', 'Direktbuchung & Anfragen', 'Gästebereich mit Rechnungen', 'E-Mail-Benachrichtigungen', 'SSL & Hosting in Deutschland'],
  highlight: false
},
{
  name: 'Business',
  price: '99 €',
  unit: '/ Monat',
  for: 'Pensionen & Boutique-Hotels bis 30 Zimmer',
  features: ['Alles aus Basis', 'Zimmer, Preispläne & Extras', 'Hero-Slider & Buchungsmaske anpassbar', 'Zahlungsarten frei wählbar', 'E-Mail-Branding & FAQ-Chatbot'],
  highlight: true
},
{
  name: 'Premium',
  price: 'auf Anfrage',
  unit: '',
  for: 'Hotels & Gruppen mit mehreren Häusern',
  features: ['Alles aus Business', 'Channel-Manager & PMS-Schnittstellen', 'Individuelle Integrationen', 'Persönlicher Ansprechpartner', 'SLA & Priorität-Support'],
  highlight: false
}];


export function PricingSection() {
  return (
    <section data-ev-id="ev_4a22237926" id="preise" className="scroll-mt-16 bg-muted py-20 lg:py-28">
			<div data-ev-id="ev_cb1f3f47c0" className="mx-auto max-w-7xl px-5 lg:px-8">
				<div data-ev-id="ev_9b0271f71e" className="mx-auto flex max-w-2xl flex-col items-center gap-4 text-center">
					<p data-ev-id="ev_f73580231f" className="flex items-center gap-2 text-sm font-semibold text-accent">
						<span data-ev-id="ev_6069bd91af" className="h-px w-6 bg-current" aria-hidden="true" /> Preise
					</p>
					<h2 data-ev-id="ev_d40ca3432b" className="font-heading text-3xl font-bold leading-tight tracking-tight text-balance sm:text-4xl lg:text-[2.75rem]">
						Faire Tarife, <span data-ev-id="ev_015c329041" className="text-gradient-flow">null Provision</span>
					</h2>
					<p data-ev-id="ev_4563648527" className="text-lg text-muted-foreground text-pretty">Monatlich kündbar. Einrichtung, Hosting und Updates inklusive.</p>
				</div>
				<ul data-ev-id="ev_d46eaf7123" className="mt-14 grid gap-6 lg:grid-cols-3">
					{tiers.map((t) =>
          <li data-ev-id="ev_83f8ac878d"
          key={t.name}
          className={`flex flex-col rounded-xl p-8 ${t.highlight ? 'bg-gradient-to-br from-[#7c3aed] via-[#a34fc4] to-[#d6539f] text-white shadow-2xl shadow-[#8b5cf6]/30 lg:-translate-y-3' : 'border border-border bg-card'}`}>
            
							<h3 data-ev-id="ev_4b22d11630" className="font-heading text-xl font-bold">{t.name}</h3>
							<p data-ev-id="ev_1c3d9dc958" className={`mt-1 text-sm ${t.highlight ? 'text-white/70' : 'text-muted-foreground'}`}>{t.for}</p>
							<p data-ev-id="ev_183de001d1" className="mt-6 flex items-baseline gap-1">
								<span data-ev-id="ev_ef12241694" className="font-heading text-4xl font-extrabold">{t.price}</span>
								<span data-ev-id="ev_3503c792a0" className={t.highlight ? 'text-white/70' : 'text-muted-foreground'}>{t.unit}</span>
							</p>
							<ul data-ev-id="ev_2f6200d612" className="mt-6 flex flex-1 flex-col gap-3 text-sm">
								{t.features.map((f) =>
              <li data-ev-id="ev_bd0374c212" key={f} className="flex items-start gap-2.5">
										<Check className={`mt-0.5 h-4 w-4 shrink-0 ${t.highlight ? 'text-white' : 'text-primary'}`} aria-hidden="true" /> {f}
									</li>
              )}
							</ul>
							<a data-ev-id="ev_318742c22c"
            href="#kontakt"
            className={`mt-8 inline-flex justify-center rounded-md px-5 py-3 font-semibold transition ${t.highlight ? 'bg-[#0a0910] text-white hover:bg-black' : 'border border-border text-ink hover:bg-muted'}`}>
              
								{t.price === 'auf Anfrage' ? 'Angebot anfordern' : 'Demo anfragen'}
							</a>
						</li>
          )}
				</ul>
			</div>
		</section>);

}