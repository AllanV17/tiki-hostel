/** Keep internal links under the configured base, trimming Astro's trailing slash first. */
export function withBase(path: `/${string}`): string {
	return `${import.meta.env.BASE_URL.replace(/\/+$/, '')}${path}`;
}
