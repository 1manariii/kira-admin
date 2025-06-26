import { writeFileSync } from 'fs';
import { SitemapStream, streamToPromise } from 'sitemap';

// Определите ваши пути
const routes = [
	'/',
	'/for-buyers/',
	'/for-suppliers/',
	'/for-agent/'
];

// Создайте поток для sitemap
const sitemapStream = new SitemapStream({
	hostname: 'https://kira.pw'
}); // Замените на ваш домен

// Добавьте маршруты в поток
routes.forEach(route => {
	sitemapStream.write({ url: route, changefreq: 'daily', priority: 0.5 });
});

// Закройте поток и получите результат
sitemapStream.end();
streamToPromise(sitemapStream)
	.then(data => {
		writeFileSync('public/sitemap.xml', data.toString());
		console.log('Sitemap создан: public/sitemap.xml');
	})
	.catch(err => {
		console.error('Ошибка при создании sitemap:', err);
	});
