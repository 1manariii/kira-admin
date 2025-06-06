export function addHttpsUrl(url: string): string {
	if (url.startsWith('https://') || url.startsWith('http://')) {
		return url // Если протокол уже есть, оставляем как есть
	} else {
		return `https://${url.startsWith('www.') ? url : `www.${url}`}` // Добавляем https и www, если их нет
	}
}
