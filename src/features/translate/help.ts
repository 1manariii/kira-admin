export const changeLanguage = async (value?: string) => {
  const currentDomain = window.location.hostname;
  const domainToSet = currentDomain.startsWith('www.')
    ? currentDomain.slice(4)
    : currentDomain;
	// @ts-ignore
	if (window.google && window.google.translate) {
		const lang = value;

		if (lang === 'ru') {
			document.cookie = `googtrans=; domain=.${domainToSet}; path=/; expires=Thu, 01 Jan 1970 00:00:00 GMT`;

			document.cookie =
				'googtrans=; path=/; expires=Thu, 01 Jan 1970 00:00:00 GMT';

			document.cookie = `googtrans=; domain=${domainToSet}.ru; path=/; expires=Thu, 01 Jan 1970 00:00:00 GMT`;
			window.location.reload();
		} else {
			const pastExpiry = 'expires=Thu, 01 Jan 1970 00:00:00 GMT';

			document.cookie = `googtrans=; domain=.${domainToSet}; path=/; ${pastExpiry}`;

			document.cookie = `googtrans=; domain=${domainToSet}; path=/; ${pastExpiry}`;

			const futureExpiry = 'expires=Fri, 31 Dec 9999 23:59:59 GMT'; // Пример даты

			document.cookie = `googtrans=/ru/${lang}; domain=.${domainToSet}.ru; path=/; ${futureExpiry}; Secure; SameSite=Lax`;

			document.cookie = `googtrans=/ru/${lang}; path=/; ${futureExpiry}; Secure; SameSite=Lax`;

			const select =
				document.querySelector<HTMLSelectElement>('.goog-te-combo');

			if (select) {
				//@ts-ignore
				select.value = lang;
				select.dispatchEvent(new Event('change'));
			} else {
				window.location.reload();
			}
		}
	} else {
		console.error('Google Translate API not loaded');
	}
};
