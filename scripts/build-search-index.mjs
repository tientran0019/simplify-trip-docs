import { readFile, readdir } from 'node:fs/promises';
import { join } from 'node:path';
import { close, createIndex } from 'pagefind';

const buildDir = '.next';
const outputPath = 'public/_pagefind';
const { routes } = JSON.parse(await readFile(join(buildDir, 'prerender-manifest.json'), 'utf8'));
const docsRoutes = Object.keys(routes).filter(url => /^\/(en|vi)(?:\/|$)/.test(url));

if (docsRoutes.length === 0) {
	throw new Error('Pagefind: Next.js did not prerender any English or Vietnamese docs routes.');
}

const appDir = join(buildDir, 'server', 'app');
// Next.js scopes prerendered HTML by source route when a build adapter is active.
const routeCache = join(buildDir, 'server', 'route-cache', 'APP_PAGE');
const scopes = await readdir(routeCache, { withFileTypes: true }).catch(error => {
	if (error.code === 'ENOENT') return [];
	throw error;
});
const htmlDirs = [
	...scopes.filter(entry => entry.isDirectory()).map(entry => join(routeCache, entry.name, '$')),
	appDir,
];

async function readPrerenderedPage(url) {
	for (const dir of htmlDirs) {
		try {
			return await readFile(join(dir, `${url}.html`), 'utf8');
		} catch (error) {
			if (error.code !== 'ENOENT') throw error;
		}
	}
	throw new Error(`Pagefind: missing prerendered HTML for ${url} in ${htmlDirs.join(', ')}.`);
}

try {
	const { index, errors } = await createIndex();
	if (!index || errors.length) throw new Error(`Pagefind: ${errors.join('; ')}`);

	for (const url of docsRoutes) {
		const content = await readPrerenderedPage(url);
		const result = await index.addHTMLFile({ url, content });
		if (result.errors.length) throw new Error(`Pagefind: ${url}: ${result.errors.join('; ')}`);
	}

	const result = await index.writeFiles({ outputPath });
	if (result.errors.length) throw new Error(`Pagefind: ${result.errors.join('; ')}`);
	console.log(`Pagefind indexed ${docsRoutes.length} documentation pages in ${result.outputPath}.`);
} finally {
	await close();
}
