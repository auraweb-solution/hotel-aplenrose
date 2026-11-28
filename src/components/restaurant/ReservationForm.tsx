import { useEffect, useState, type FormEvent } from 'react';
import { Link } from 'react-router';
import { CalendarDays, CheckCircle2, Users } from 'lucide-react';
import type { Tables } from '@/integrations/supabase/helpers';
import { useAuth } from '@/contexts/AuthContext';
import { GuestGate } from '@/components/hotel/GuestGate';
import { ErrorNote, Spinner } from '@/components/ui-bits';
import { btnPrimary, cardCls, inputCls, labelCls } from '@/lib/ui';
import { addDays, callReservations, isoDate, type Slot } from '@/lib/restaurant';
import { useHotelI18n } from '@/contexts/HotelI18nContext';

interface SlotResult {
  closed: boolean;
  reason: string | null;
  slots: Slot[];
}

/** Table reservation: date + party size → free times → guest details. Confirmed automatically while seats are free. */
export function ReservationForm({ property }: {property: Tables<'properties'>;}) {
  const { t, locale } = useHotelI18n();
  const today = isoDate();
  const [date, setDate] = useState(today);
  const [party, setParty] = useState(2);
  const [result, setResult] = useState<SlotResult | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [time, setTime] = useState('');
  const [refresh, setRefresh] = useState(0);
  const [done, setDone] = useState<{date: string;time: string;party: number;} | null>(null);

  useEffect(() => {
    let active = true;
    setLoading(true);
    setTime('');
    callReservations<SlotResult>({ action: 'slots', propertyId: property.id, date, party }).then(({ data, error: err }) => {
      if (!active) return;
      setError(err ?? null);
      setResult(data ?? null);
      setLoading(false);
    });
    return () => {
      active = false;
    };
  }, [property.id, date, party, refresh]);

  const maxParty = property.reservation_max_party;
  const freeSlots = result?.slots.filter((s) => s.available) ?? [];

  if (done) {
    return (
      <section data-ev-id="ev_8505768425" id="reservieren" className={`${cardCls} scroll-mt-6 p-6`} aria-labelledby="reserve-title">
				<div data-ev-id="ev_fca47083f0" className="flex flex-col gap-2 rounded-lg bg-emerald-50 p-5 text-emerald-900" role="status">
					<CheckCircle2 className="h-7 w-7" aria-hidden="true" />
					<h2 data-ev-id="ev_8545f2f6eb" id="reserve-title" className="font-heading text-lg font-semibold">{t('Ihr Tisch ist reserviert')}</h2>
					<p data-ev-id="ev_e8f3d2225d">
						{new Date(`${done.date}T12:00:00`).toLocaleDateString(locale, { weekday: 'long', day: 'numeric', month: 'long' })}, {done.time} · {t('{n} Personen', { n: done.party })}
					</p>
					<p data-ev-id="ev_4a4988d5f7" className="text-sm">{t('Die Bestätigung haben wir Ihnen per E-Mail geschickt.')}</p>
					<Link data-ev-id="ev_59ef7e4688" to="/gast" className="font-semibold underline">
						{t('Meine Reservierungen')}
					</Link>
				</div>
			</section>);

  }

  if (!property.reservation_enabled) {
    return (
      <section data-ev-id="ev_eee03f76ae" id="reservieren" className={`${cardCls} scroll-mt-6 p-6`}>
				<h2 data-ev-id="ev_d2ca2fbffd" className="font-heading text-xl font-semibold">{t('Tisch reservieren')}</h2>
				<p data-ev-id="ev_1cafb937d5" className="mt-2 text-sm text-muted-foreground">{t('Online-Reservierungen sind derzeit nicht möglich. Bitte rufen Sie uns an.')}</p>
				{property.phone &&
        <a data-ev-id="ev_b6f307b0f4" href={`tel:${property.phone}`} className={`${btnPrimary} mt-4 w-full`}>
						{property.phone}
					</a>
        }
			</section>);

  }

  return (
    <section data-ev-id="ev_39530f48be" id="reservieren" className={`${cardCls} scroll-mt-6 p-6`} aria-labelledby="reserve-title">
			<h2 data-ev-id="ev_0d599df3ae" id="reserve-title" className="font-heading text-xl font-semibold">{t('Tisch reservieren')}</h2>
			<p data-ev-id="ev_5d8dde3b99" className="mt-1 text-sm text-muted-foreground">{t('Sofort bestätigt, solange Plätze frei sind.')}</p>

			<div data-ev-id="ev_fde2cb5083" className="mt-5 grid grid-cols-2 gap-3">
				<label data-ev-id="ev_5140f3d01c" className={labelCls}>
					<span data-ev-id="ev_5b5691daaf" className="flex items-center gap-1.5"><CalendarDays className="h-4 w-4 text-muted-foreground" aria-hidden="true" /> {t('Datum')}</span>
					<input data-ev-id="ev_e824a9832c" type="date" value={date} min={today} max={addDays(today, property.reservation_days_ahead)} onChange={(e) => e.target.value && setDate(e.target.value)} className={inputCls} />
				</label>
				<label data-ev-id="ev_83f79c3510" className={labelCls}>
					<span data-ev-id="ev_fcc75f841f" className="flex items-center gap-1.5"><Users className="h-4 w-4 text-muted-foreground" aria-hidden="true" /> {t('Personen')}</span>
					<select data-ev-id="ev_c395b6ed26" value={party} onChange={(e) => setParty(Number(e.target.value))} className={inputCls}>
						{Array.from({ length: maxParty }, (_, i) => i + 1).map((n) =>
            <option data-ev-id="ev_fc9bc7d255" key={n} value={n}>{n}</option>
            )}
					</select>
				</label>
			</div>
			<p data-ev-id="ev_da06564d17" className="mt-2 text-xs text-muted-foreground">{t('Für mehr als {n} Personen rufen Sie uns bitte an.', { n: maxParty })}</p>

			<fieldset data-ev-id="ev_1f0029b991" className="mt-5">
				<legend data-ev-id="ev_c406976ec0" className={labelCls}>{t('Uhrzeit')}</legend>
				{loading ?
        <div data-ev-id="ev_2f1a2ad012" className="flex justify-center py-6"><Spinner /></div> :
        result?.closed ?
        <p data-ev-id="ev_5e4f5f2dc0" className="mt-2 rounded-lg bg-muted px-4 py-3 text-sm text-muted-foreground">
						{result.reason === 'range' ? t('Für dieses Datum sind noch keine Reservierungen möglich.') : t('An diesem Tag haben wir geschlossen.')}
					</p> :
        freeSlots.length === 0 ?
        <p data-ev-id="ev_83c3bcd3f9" className="mt-2 rounded-lg bg-muted px-4 py-3 text-sm text-muted-foreground">{t('An diesem Tag ist leider kein Tisch mehr frei. Bitte wählen Sie ein anderes Datum.')}</p> :

        <div data-ev-id="ev_ea329713c5" className="mt-2 grid grid-cols-4 gap-2">
						{result?.slots.map((s) =>
          <button data-ev-id="ev_3f2d515679"
          key={s.time}
          type="button"
          disabled={!s.available}
          aria-pressed={time === s.time}
          onClick={() => setTime(s.time)}
          className={`min-h-11 rounded-md border text-sm font-semibold tabular-nums transition disabled:cursor-not-allowed disabled:border-transparent disabled:bg-muted disabled:text-muted-foreground/50 disabled:line-through ${time === s.time ? 'border-primary bg-primary text-primary-foreground' : 'border-border bg-white text-ink hover:border-primary'}`}>
            
								{s.time}
							</button>
          )}
					</div>
        }
			</fieldset>
			<ErrorNote message={error} />

			{time &&
      <div data-ev-id="ev_617ef942ab" className="mt-5 border-t border-border pt-5">
					<GuestGate action={t('einen Tisch zu reservieren')}>
						<GuestDetails
            property={property}
            date={date}
            time={time}
            party={party}
            onDone={() => setDone({ date, time, party })}
            onTaken={() => setRefresh((n) => n + 1)} />
          
					</GuestGate>
				</div>
      }
		</section>);

}

function GuestDetails({ property, date, time, party, onDone, onTaken }: {property: Tables<'properties'>;date: string;time: string;party: number;onDone: () => void;onTaken: () => void;}) {
  const { user } = useAuth();
  const { t } = useHotelI18n();
  const [name, setName] = useState(() => user?.user_metadata?.full_name as string | undefined ?? '');
  const [phone, setPhone] = useState('');
  const [note, setNote] = useState('');
  const [website, setWebsite] = useState('');
  const [startedAt] = useState(() => Date.now());
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function submit(e: FormEvent) {
    e.preventDefault();
    setError(null);
    setBusy(true);
    const { error: err } = await callReservations({ action: 'reserve', propertyId: property.id, date, time, party, name, phone, note, website, startedAt });
    setBusy(false);
    if (err) {
      setError(t(err));
      if (err.includes('kein Tisch')) onTaken();
      return;
    }
    onDone();
  }

  return (
    <form data-ev-id="ev_34b23a4d23" onSubmit={submit} className="flex flex-col gap-4">
			<label data-ev-id="ev_2030a5826d" className={labelCls}>
				{t('Name')}
				<input data-ev-id="ev_fcf4b0f35a" required maxLength={120} value={name} onChange={(e) => setName(e.target.value)} autoComplete="name" className={inputCls} />
			</label>
			<label data-ev-id="ev_982616d836" className={labelCls}>
				{t('Telefon (optional)')}
				<input data-ev-id="ev_776a8853f7" type="tel" maxLength={40} value={phone} onChange={(e) => setPhone(e.target.value)} autoComplete="tel" className={inputCls} />
			</label>
			<label data-ev-id="ev_24b0c849ca" className={labelCls}>
				{t('Hinweis (optional)')}
				<textarea data-ev-id="ev_7697b1e5dd" rows={2} maxLength={1000} value={note} onChange={(e) => setNote(e.target.value)} placeholder={t('z. B. Kinderstuhl, Allergien, Anlass')} className={`${inputCls} resize-y`} />
			</label>
			{/* Bot-Schutz: für Menschen unsichtbar */}
			<label data-ev-id="ev_e890795b30" className="absolute -left-[9999px] h-px w-px overflow-hidden" aria-hidden="true">
				Website
				<input data-ev-id="ev_1f9e5bd8aa" tabIndex={-1} autoComplete="off" value={website} onChange={(e) => setWebsite(e.target.value)} />
			</label>
			{property.reservation_note && <p data-ev-id="ev_344e97525f" className="rounded-lg bg-muted px-4 py-3 text-sm text-ink/85">{property.reservation_note}</p>}
			<ErrorNote message={error} />
			<button data-ev-id="ev_627252c264" type="submit" disabled={busy || !name.trim()} className={btnPrimary}>
				{busy ? t('Wird reserviert …') : t('Verbindlich reservieren · {time} Uhr', { time })}
			</button>
		</form>);

}