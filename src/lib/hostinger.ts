import type { Tables } from '@/integrations/supabase/helpers';
import { supabase } from '@/integrations/supabase/client';
import { functionError } from '@/lib/notify';

export interface DomainOffer {
	domain: string;
	available: boolean;
	alternative: boolean;
	restriction: string | null;
	item_id: string | null;
	price: number | null;
	renewal: number | null;
	currency: string | null;
}

type Property = Tables<'properties'>;

async function call<T>(body: Record<string, unknown>, fallback: string): Promise<{ data: T | null; error: string | null }> {
	if (!supabase) return { data: null, error: 'Keine Verbindung zum Server.' };
	const { data, error } = await supabase.functions.invoke<T>('hostinger-domains', { body });
	if (error) return { data: null, error: await functionError(error, fallback) };
	return { data: data ?? null, error: null };
}

export const searchDomains = (query: string) =>
	call<{ results: DomainOffer[] }>({ action: 'search', query }, 'Die Domainsuche ist fehlgeschlagen.');

export const purchaseDomain = (propertyId: string, domain: string, itemId: string) =>
	call<{ purchased?: boolean; pending?: boolean; message?: string; property?: Property }>(
		{ action: 'purchase', property_id: propertyId, domain, item_id: itemId },
		'Der Kauf ist fehlgeschlagen.',
	);

export const setHostingerDns = (propertyId: string, target?: string) =>
	call<{ ok: boolean; property?: Property }>({ action: 'dns', property_id: propertyId, target }, 'DNS konnte nicht gesetzt werden.');

export interface SaleOffer {
	domain: string;
	available: boolean;
	price_cents: number | null;
}

/** Hotels: availability for the endings AuraWeb sells, with AuraWeb's fixed yearly prices. */
export const checkDomainForSale = (query: string) =>
	call<{ results: SaleOffer[] }>({ action: 'check', query }, 'Die Verfügbarkeit konnte nicht geprüft werden.');

/** Operator: approve a hotel's order – buys the domain at Hostinger and assigns it. */
export const approveDomainOrder = (orderId: string) =>
	call<{ purchased?: boolean; pending?: boolean; message?: string; order?: Tables<'domain_orders'>; property?: Property }>(
		{ action: 'approve_order', order_id: orderId },
		'Der Kauf ist fehlgeschlagen.',
	);

/** Hostinger catalog prices are in cents. */
export function formatCents(cents: number | null, currency: string | null) {
	if (cents == null) return '–';
	return new Intl.NumberFormat('de-DE', { style: 'currency', currency: currency || 'EUR' }).format(cents / 100);
}
