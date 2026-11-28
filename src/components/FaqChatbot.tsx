import { useEffect, useRef, useState, type FormEvent } from 'react';
import { Bot, MessageCircle, Send, X } from 'lucide-react';
import type { Tables } from '@/integrations/supabase/helpers';
import { formatEuro } from '@/lib/format';

type Property = Tables<'properties'>;
interface ChatMsg {
  from: 'bot' | 'user';
  text: string;
}

const topics = [
{ id: 'parking', label: 'Parkplätze', keys: ['park', 'auto', 'stellplatz', 'garage'] },
{ id: 'checkin', label: 'Check-in / Check-out', keys: ['check', 'anreise', 'abreise', 'ankunft', 'uhr', 'zeit'] },
{ id: 'price', label: 'Preise', keys: ['preis', 'kost', 'euro', '€', 'nacht', 'teuer'] },
{ id: 'contact', label: 'Kontakt', keys: ['kontakt', 'telefon', 'anruf', 'mail', 'erreich'] },
{ id: 'address', label: 'Adresse & Anreise', keys: ['adresse', 'wo ', 'lage', 'weg', 'anfahrt', 'navi'] },
{ id: 'booking', label: 'Buchen', keys: ['buch', 'reserv', 'zimmer', 'frei', 'verfügbar'] }] as
const;

function answer(p: Property, topic: (typeof topics)[number]['id']): string {
  switch (topic) {
    case 'parking':
      return p.has_parking ?
      `Ja, es gibt Parkplätze direkt vor Ort.${p.parking_info ? ` ${p.parking_info}` : ''}` :
      `Leider gibt es keine eigenen Parkplätze vor Ort.${p.parking_info ? ` Tipp: ${p.parking_info}` : ''}`;
    case 'checkin':
      return `Check-in ist ab ${p.check_in_time ?? '15:00'} Uhr möglich, Check-out bis ${p.check_out_time ?? '11:00'} Uhr.`;
    case 'price':
      return `Übernachtungen beginnen ab ${formatEuro(p.price_per_night)} pro Nacht. Den genauen Preis sehen Sie im Buchungsformular.`;
    case 'contact':{
        const parts = [p.phone && `Telefon: ${p.phone}`, p.email && `E-Mail: ${p.email}`].filter(Boolean);
        return parts.length ?
        `Sie erreichen uns so: ${parts.join(' · ')}. Oder nutzen Sie das Kontaktformular auf dieser Seite.` :
        'Nutzen Sie gern das Kontaktformular auf dieser Seite – wir antworten schnellstmöglich.';
      }
    case 'address':
      return p.address ? `Sie finden uns hier: ${p.address}.` : 'Die genaue Adresse erhalten Sie mit Ihrer Buchungsbestätigung.';
    case 'booking':
      return 'Wählen Sie im Buchungsformular auf dieser Seite Ihre Reisedaten und senden Sie die Anfrage. Wir bestätigen sie zeitnah.';
  }
}

function match(p: Property, input: string): string {
  const q = input.toLowerCase();
  const t = topics.find((x) => x.keys.some((k) => q.includes(k)));
  if (t) return answer(p, t.id);
  return 'Das kann ich leider nicht beantworten. Wählen Sie ein Thema unten oder schreiben Sie uns über das Kontaktformular.';
}

export function FaqChatbot({ property }: {property: Property;}) {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState('');
  const [msgs, setMsgs] = useState<ChatMsg[]>([
  { from: 'bot', text: `Hallo! Ich bin der Assistent von ${property.name}. Wobei kann ich helfen?` }]
  );
  const listRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = listRef.current;
    if (el) el.scrollTop = el.scrollHeight;
  }, [msgs, open]);

  function ask(question: string, reply: string) {
    setMsgs((m) => [...m, { from: 'user', text: question }, { from: 'bot', text: reply }]);
  }

  function submit(e: FormEvent) {
    e.preventDefault();
    const q = input.trim();
    if (!q) return;
    ask(q, match(property, q));
    setInput('');
  }

  return (
    <div data-ev-id="ev_ce621455c6" className="fixed right-4 bottom-4 z-50 flex flex-col items-end gap-3 sm:right-6 sm:bottom-6">
			{open &&
      <div data-ev-id="ev_617f859e3e"
      id="faq-chatbot"
      role="dialog"
      aria-label="FAQ-Chatbot"
      className="flex h-[32rem] max-h-[calc(100vh-7rem)] w-[calc(100vw-2rem)] max-w-sm flex-col overflow-hidden rounded-xl border border-border bg-white shadow-[0_20px_50px_-12px_rgba(14,59,67,0.35)]">
        
					<div data-ev-id="ev_e43d59eb06" className="flex items-center justify-between bg-primary px-4 py-3 text-white">
						<span data-ev-id="ev_0b47daf9e1" className="flex items-center gap-2 font-semibold">
							<Bot className="h-5 w-5" aria-hidden="true" /> Fragen & Antworten
						</span>
						<button data-ev-id="ev_7c910c8934" type="button" onClick={() => setOpen(false)} aria-label="Chat schließen" className="grid h-9 w-9 place-items-center rounded-md hover:bg-white/10">
							<X className="h-5 w-5" aria-hidden="true" />
						</button>
					</div>
					<div data-ev-id="ev_4dcb9d39b0" ref={listRef} className="flex flex-1 flex-col gap-2.5 overflow-y-auto p-4" aria-live="polite">
						{msgs.map((m, i) =>
          <p data-ev-id="ev_9525cbef12"
          key={i}
          className={`max-w-[85%] rounded-lg px-3.5 py-2 text-sm leading-relaxed ${
          m.from === 'bot' ? 'self-start bg-muted text-ink' : 'self-end bg-primary text-white'}`
          }>
            
								{m.text}
							</p>
          )}
					</div>
					<div data-ev-id="ev_20057e1ac1" className="flex flex-wrap gap-1.5 border-t border-border px-4 pt-3">
						{topics.map((t) =>
          <button data-ev-id="ev_2e377536ee"
          key={t.id}
          type="button"
          onClick={() => ask(t.label, answer(property, t.id))}
          className="rounded-md border border-border px-2.5 py-1.5 text-xs font-medium text-ink hover:border-primary hover:text-primary">
            
								{t.label}
							</button>
          )}
					</div>
					<form data-ev-id="ev_d9dc313823" onSubmit={submit} className="flex gap-2 p-3">
						<label data-ev-id="ev_47d9098973" htmlFor="chat-input" className="sr-only">
							Frage eingeben
						</label>
						<input data-ev-id="ev_409c0316cb"
          id="chat-input"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="z. B. Gibt es Parkplätze?"
          className="min-w-0 flex-1 rounded-md border border-input px-3 py-2 text-sm focus:border-primary focus:ring-2 focus:ring-primary/20 focus:outline-none" />
          
						<button data-ev-id="ev_866f3ccc7c" type="submit" aria-label="Senden" className="grid h-10 w-10 place-items-center rounded-md bg-accent text-white hover:brightness-105">
							<Send className="h-4 w-4" aria-hidden="true" />
						</button>
					</form>
				</div>
      }
			<button data-ev-id="ev_6a09ff1ccc"
      type="button"
      onClick={() => setOpen((o) => !o)}
      aria-expanded={open}
      aria-controls="faq-chatbot"
      aria-label={open ? 'Chat schließen' : 'Fragen? Chat öffnen'}
      className="grid h-14 w-14 place-items-center rounded-full bg-accent text-white shadow-lg transition hover:scale-105">
        
				{open ? <X className="h-6 w-6" aria-hidden="true" /> : <MessageCircle className="h-6 w-6" aria-hidden="true" />}
			</button>
		</div>);

}