import { useMemo, type CSSProperties } from 'react';
import { Bus, CalendarClock, Car, Clock, FileText, Mail, MapPin, Phone } from 'lucide-react';
import type { Tables } from '@/integrations/supabase/helpers';
import { PublicHeader } from '@/components/PublicHeader';
import { HeroSlider, type Slide } from '@/components/hotel/HeroSlider';
import { HotelTexts } from '@/components/hotel/HotelTexts';
import { HotelExcursions } from '@/components/hotel/HotelExcursions';
import { HotelLocation } from '@/components/hotel/HotelLocation';
import { HotelContactForm } from '@/components/hotel/HotelContactForm';
import { HotelFooter } from '@/components/hotel/HotelFooter';
import { OpeningHoursCard } from '@/components/restaurant/OpeningHoursCard';
import { ReservationForm } from '@/components/restaurant/ReservationForm';
import { WeatherWidget } from '@/components/hotel/WeatherWidget';
import { HotelI18nProvider, type HotelI18n } from '@/contexts/HotelI18nContext';
import { cardCls } from '@/lib/ui';
import { mediaUrl } from '@/lib/media';
import { hotelPaths } from '@/lib/booking';
import { parseHours } from '@/lib/restaurant';
import heroFallback from '@/assets/generated/restaurant-hero.webp';

const HEX = /^#[0-9a-fA-F]{6}$/;

interface Props {
  property: Tables<'properties'>;
  slides: Tables<'property_images'>[];
  places: Tables<'property_places'>[];
  excursions: Tables<'property_excursions'>[];
  onDomain: boolean;
  i18n: HotelI18n;
}

/** Public page of a Gasthaus/Wirtschaft – same building blocks as the hotel page, with table reservation instead of room booking. */
export function RestaurantPage({ property, slides: images, places, excursions, onDomain, i18n }: Props) {
  const { t } = i18n;
  const slides: Slide[] = useMemo(() => {
    const list = images.map((s) => ({ id: s.id, src: mediaUrl(s.path) ?? heroFallback, title: s.title, subtitle: s.subtitle }));
    return list.length ? list : [{ id: 'cover', src: mediaUrl(property.cover_path) ?? heroFallback }];
  }, [images, property.cover_path]);

  const brandStyle = {
    ...(HEX.test(property.brand_color) ? { '--color-primary': property.brand_color } : {}),
    ...(HEX.test(property.accent_color) ? { '--color-accent': property.accent_color, '--color-ring': property.accent_color } : {})
  } as CSSProperties;

  const todayHours = parseHours(property.opening_hours)[String(new Date().getDay())] ?? [];
  const todayLine = todayHours.length ? t('Heute geöffnet: {hours}', { hours: todayHours.map(([o, c]) => `${o} – ${c}`).join(' · ') }) : t('Heute Ruhetag');
  const menu = mediaUrl(property.menu_path);

  const facts = [
  ...(property.address ? [{ icon: MapPin, label: t('Adresse'), value: property.address }] : []),
  ...(property.phone ? [{ icon: Phone, label: t('Telefon'), value: property.phone }] : []),
  ...(property.email ? [{ icon: Mail, label: t('E-Mail'), value: property.email }] : []),
  { icon: Car, label: t('Parken'), value: `${property.has_parking ? t('Parkplätze vor Ort') : t('Keine Parkplätze vor Ort')}${property.parking_info ? ` – ${property.parking_info}` : ''}` },
  ...(property.public_transport_available || property.public_transport_info ?
  [{ icon: Bus, label: t('ÖPNV'), value: `${property.public_transport_available ? t('ÖPNV vor Ort erreichbar') : t('Kein ÖPNV in der Nähe')}${property.public_transport_info ? ` – ${property.public_transport_info}` : ''}` }] :
  [])];


  return (
    <HotelI18nProvider value={i18n}>
			<div data-ev-id="ev_b75b3fdd8c" className="min-h-screen bg-muted font-sans text-ink antialiased" style={brandStyle}>
				<PublicHeader brand={{ logo: mediaUrl(property.logo_path), name: property.name, href: hotelPaths(property.slug, onDomain).hotel, links: [{ label: t('Tisch reservieren'), href: '#reservieren' }] }} />
				{property.verification_status !== 'approved' &&
        <p data-ev-id="ev_7cc7d6e239" role="status" className="bg-amber-50 px-5 py-3 text-center text-sm font-medium text-amber-900">
						{t('Vorschau: Diese Seite ist noch nicht freigegeben und für Gäste nicht sichtbar.')}
					</p>
        }
				<HeroSlider slides={slides} name={property.name} tagline={property.tagline} logo={mediaUrl(property.logo_path)} priceLine={todayLine}>
					<div data-ev-id="ev_c48e9e96d0" className="flex flex-col gap-3 rounded-xl bg-white/95 p-4 text-ink shadow-lg sm:flex-row sm:items-center sm:justify-between">
						<p data-ev-id="ev_4a58b107cf" className="flex items-center gap-2 text-sm font-medium">
							<Clock className="h-4 w-4 shrink-0 text-primary" aria-hidden="true" /> {todayLine}
						</p>
						<a data-ev-id="ev_f8044b2b05" href="#reservieren" className="inline-flex min-h-11 items-center justify-center gap-2 rounded-md bg-accent px-5 text-sm font-semibold text-accent-foreground transition hover:brightness-105">
							<CalendarClock className="h-4 w-4" aria-hidden="true" /> {property.booking_cta_label || t('Tisch reservieren')}
						</a>
					</div>
				</HeroSlider>

				<main data-ev-id="ev_59029cf83d" className="mx-auto grid max-w-7xl gap-8 px-5 py-10 lg:grid-cols-[1fr_26rem] lg:px-8">
					<div data-ev-id="ev_977c82587b" className="flex min-w-0 flex-col gap-10">
						<section data-ev-id="ev_bff83039d6" className={`${cardCls} grid gap-6 p-6 md:grid-cols-[1.3fr_1fr]`}>
							<div data-ev-id="ev_5d7f38719a">
								<h2 data-ev-id="ev_19de739c19" className="font-heading text-xl font-semibold">{t('Willkommen')}</h2>
								<p data-ev-id="ev_1414ec7a31" className="mt-3 leading-relaxed whitespace-pre-line text-ink/85 text-pretty">
									{property.description || t('Schön, dass Sie da sind. Reservieren Sie Ihren Tisch im {name} direkt online.', { name: property.name })}
								</p>
							</div>
							<div data-ev-id="ev_ac524548f7" className="flex flex-col gap-4">
								<dl data-ev-id="ev_939e8d7c3d" className="flex flex-col gap-4">
									{facts.map((f) =>
                  <div data-ev-id="ev_a8a42a22b8" key={f.label} className="flex gap-3">
											<f.icon className="mt-0.5 h-5 w-5 shrink-0 text-primary" aria-hidden="true" />
											<div data-ev-id="ev_1cd6c735b1">
												<dt data-ev-id="ev_910333674f" className="text-sm text-muted-foreground">{f.label}</dt>
												<dd data-ev-id="ev_b92f9e6a33" className="font-medium break-words">{f.value}</dd>
											</div>
										</div>
                  )}
								</dl>
								<WeatherWidget property={property} />
								{menu &&
                <a data-ev-id="ev_0cf52584cb" href={menu} target="_blank" rel="noopener" className="inline-flex min-h-11 items-center gap-2 self-start rounded-md border border-border px-4 text-sm font-semibold text-primary hover:bg-muted">
										<FileText className="h-4 w-4" aria-hidden="true" /> {t('Speisekarte ansehen')}
									</a>
                }
							</div>
						</section>
						<OpeningHoursCard property={property} />
						<HotelTexts property={property} />
						<HotelExcursions excursions={excursions} name={property.name} />
						<HotelLocation property={property} places={places} />
						<HotelContactForm property={property} />
					</div>
					<aside data-ev-id="ev_71c2f1120b" className="flex flex-col gap-4 lg:sticky lg:top-6 lg:self-start">
						<ReservationForm property={property} />
					</aside>
				</main>

				<HotelFooter property={property} />
			</div>
		</HotelI18nProvider>);

}