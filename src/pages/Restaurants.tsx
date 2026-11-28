import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router';
import { ArrowRight, MapPin, Search, UtensilsCrossed } from 'lucide-react';
import type { Tables } from '@/integrations/supabase/helpers';
import { supabase } from '@/integrations/supabase/client';
import { PublicHeader } from '@/components/PublicHeader';
import { PortalTypeTabs } from '@/components/PortalTypeTabs';
import { Spinner, ErrorNote } from '@/components/ui-bits';
import { btnAccent, cardCls, inputCls } from '@/lib/ui';
import { mediaUrl } from '@/lib/media';
import { usePageMeta } from '@/hooks/use-page-meta';
import heroImg from '@/assets/generated/restaurant-hero.webp';

type RestaurantLite = Pick<Tables<'properties'>, 'id' | 'name' | 'slug' | 'tagline' | 'description' | 'address' | 'cover_path' | 'showcase_image_path' | 'reservation_enabled'>;

/** Portal list of all approved Gasthäuser / Wirtschaften with table reservation. */
export default function Restaurants() {
  usePageMeta({
    title: 'Gasthäuser – Tisch online reservieren',
    description: 'Gasthäuser und Wirtschaften entdecken und direkt einen Tisch reservieren – sofort bestätigt, solange Plätze frei sind.',
    canonical: `${window.location.origin}/gasthaeuser`
  });
  const [list, setList] = useState<RestaurantLite[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [query, setQuery] = useState('');

  useEffect(() => {
    if (!supabase) {
      setLoading(false);
      return;
    }
    supabase.
    from('properties').
    select('id, name, slug, tagline, description, address, cover_path, showcase_image_path, reservation_enabled').
    eq('verification_status', 'approved').
    eq('business_type', 'restaurant').
    order('name').
    then(({ data, error: err }) => {
      if (err) setError(err.message);
      setList(data ?? []);
      setLoading(false);
    });
  }, []);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    return q ? list.filter((p) => `${p.name} ${p.address ?? ''} ${p.tagline ?? ''}`.toLowerCase().includes(q)) : list;
  }, [list, query]);

  return (
    <div data-ev-id="ev_0eee375485" className="min-h-screen bg-muted font-sans text-ink antialiased">
			<PublicHeader />
			<section data-ev-id="ev_9a7fc07c0b" className="relative isolate overflow-hidden">
				<img data-ev-id="ev_8e4dbfea7a" src={heroImg} alt="" className="absolute inset-0 -z-10 h-full w-full object-cover" />
				<div data-ev-id="ev_d593d53f3f" className="absolute inset-0 -z-10 bg-gradient-to-b from-black/60 via-black/45 to-black/70" aria-hidden="true" />
				<div data-ev-id="ev_f675b7dfc0" className="mx-auto flex max-w-7xl flex-col gap-6 px-5 pt-10 pb-10 lg:px-8 lg:pt-14">
					<PortalTypeTabs active="restaurant" />
					<div data-ev-id="ev_abc60a21af">
						<h1 data-ev-id="ev_1aba8280f7" className="max-w-2xl font-heading text-3xl font-bold tracking-tight text-white text-balance sm:text-5xl">Gasthäuser entdecken und Tisch reservieren</h1>
						<p data-ev-id="ev_22e77fffee" className="mt-3 max-w-xl text-white/85 text-pretty">Sofort bestätigt, solange Plätze frei sind – direkt beim Wirt, ohne Umwege.</p>
					</div>
					<label data-ev-id="ev_cc405b83dc" className="flex max-w-xl items-center gap-2 rounded-xl bg-white p-3 shadow-2xl shadow-black/30">
						<Search className="ml-1 h-5 w-5 shrink-0 text-muted-foreground" aria-hidden="true" />
						<span data-ev-id="ev_6592f6ade0" className="sr-only">Ort oder Gasthaus</span>
						<input data-ev-id="ev_6e9346b488" value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Ort oder Gasthaus, z. B. Garmisch" className={`${inputCls} mt-0 border-0 shadow-none focus:ring-0`} />
					</label>
				</div>
			</section>

			<main data-ev-id="ev_594ebd432d" className="mx-auto max-w-7xl px-5 py-8 lg:px-8">
				<ErrorNote message={error} />
				<p data-ev-id="ev_7285562218" className="text-sm text-muted-foreground" aria-live="polite">
					<strong data-ev-id="ev_45f9baa416" className="text-ink">{results.length}</strong> {results.length === 1 ? 'Gasthaus' : 'Gasthäuser'}
				</p>
				{loading ?
        <div data-ev-id="ev_8f3aefc3b6" className="flex justify-center p-16"><Spinner /></div> :
        list.length === 0 ?
        <p data-ev-id="ev_8a2cc1a5f3" className={`${cardCls} mt-4 p-10 text-center text-muted-foreground`}>
						Noch keine Gasthäuser freigeschaltet.{' '}
						<Link data-ev-id="ev_fb77c2dc85" to="/registrieren?typ=gasthaus" className="font-semibold text-primary hover:underline">Gasthaus registrieren</Link>
					</p> :
        results.length === 0 ?
        <p data-ev-id="ev_1f76946b2c" className={`${cardCls} mt-4 p-10 text-center text-muted-foreground`}>Kein passendes Gasthaus gefunden.</p> :

        <ul data-ev-id="ev_ca801cd6c9" className="mt-4 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
						{results.map((p) => {
            const img = mediaUrl(p.showcase_image_path) ?? mediaUrl(p.cover_path) ?? heroImg;
            return (
              <li data-ev-id="ev_8c163cbc7b" key={p.id} className={`${cardCls} flex flex-col overflow-hidden`}>
									<Link data-ev-id="ev_9bc05872f7" to={`/hotel/${p.slug}`} tabIndex={-1} aria-hidden="true">
										<img data-ev-id="ev_bd82b2454b" src={img} alt="" loading="lazy" className="aspect-[16/10] w-full object-cover" />
									</Link>
									<div data-ev-id="ev_2dd1d0da49" className="flex flex-1 flex-col gap-2 p-5">
										<h2 data-ev-id="ev_f41c4fce2d" className="font-heading text-lg font-semibold">
											<Link data-ev-id="ev_d51694af9d" to={`/hotel/${p.slug}`} className="hover:text-primary">{p.name}</Link>
										</h2>
										{p.address &&
                  <p data-ev-id="ev_65b51277bc" className="flex items-center gap-1.5 text-sm text-muted-foreground"><MapPin className="h-4 w-4 shrink-0" aria-hidden="true" /> {p.address}</p>
                  }
										{(p.tagline || p.description) && <p data-ev-id="ev_30309d1ab2" className="line-clamp-2 text-sm text-ink/80">{p.tagline || p.description}</p>}
										<Link data-ev-id="ev_c2b45e4e47" to={`/hotel/${p.slug}${p.reservation_enabled ? '#reservieren' : ''}`} className={`${btnAccent} mt-auto w-full`}>
											{p.reservation_enabled ? <><UtensilsCrossed className="h-4 w-4" aria-hidden="true" /> Tisch reservieren</> : <>Ansehen <ArrowRight className="h-4 w-4" aria-hidden="true" /></>}
										</Link>
									</div>
								</li>);

          })}
					</ul>
        }
			</main>
		</div>);

}