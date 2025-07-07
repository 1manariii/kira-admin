import { writeFileSync } from 'fs';
import { SitemapStream, streamToPromise } from 'sitemap';

const routes = [
	'/',
	'/for-buyers/',
	'/for-suppliers/',
	'/for-agent/',
	'/suppliers/',
 	'/agents/',
	'/search/'
];

const sitemapStream = new SitemapStream({
	hostname: 'https://kira.pw'
});

routes.forEach(route => {
	sitemapStream.write({ url: route, changefreq: 'daily', priority: 0.5 });
});

sitemapStream.end();
streamToPromise(sitemapStream)
	.then(data => {
		writeFileSync('public/sitemap1.xml', data.toString());
		console.log('Sitemap создан: public/sitemap.xml');
	})
	.catch(err => {
		console.error('Ошибка при создании sitemap:', err);
	});
