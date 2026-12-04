export const hostelworldUrl =
	'https://www.hostelworld.com/es/albergues/p/322155/tiki-hostel-ometepe/';
export const bookingUrl =
	'https://www.booking.com/hotel/ni/playa-tiki-hostel-ometepe.html?label=gen173nr-10CAsoqAFCGXBsYXlhLXRpa2ktaG9zdGVsLW9tZXRlcGVIClgEaKgBiAEBmAEzuAEXyAEM2AED6AEB-AEBiAIBqAIBuALv9sjXBsACAdICJGExMGZmYWVlLWE1OTQtNGM4MS05YmI1LWRjNTk1NWMyNjI3YdgCAeACAQ&dist=0&keep_landing=1&sb_price_type=total&type=total&chal_t=1794259824105&force_referer=';
export const instagramUrl = 'https://www.instagram.com/tiki_hostel_ometepe/';
export const facebookUrl = 'https://www.facebook.com/share/1KAQdk6iKj/';
export const mapsUrl = 'https://maps.app.goo.gl/eHD8jfgab4Sm5QQL7';

const whatsappNumber = '50587290518';

export function getWhatsAppUrl(message: string): string {
	return `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;
}
