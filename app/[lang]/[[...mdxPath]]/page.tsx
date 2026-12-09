import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { generateStaticParamsFor, importPage } from 'nextra/pages';
import { useMDXComponents } from '../../../mdx-components';

type PageProps = {
	params: Promise<{ lang: string; mdxPath?: string[] }>;
};

export const generateStaticParams = generateStaticParamsFor('mdxPath');
export const dynamicParams = false;

async function loadDocsPage(params: PageProps['params']) {
	const { lang, mdxPath } = await params;
	if (lang !== 'en' && lang !== 'vi') notFound();

	return { lang, mdxPath, page: await importPage(mdxPath, lang) };
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
	const { lang, mdxPath, page: { metadata } } = await loadDocsPage(params);
	const description = metadata.description || (lang === 'vi' ? 'Tài liệu cho đối tác' : 'Partner documentation');
	const title = `${metadata.title || description} | SimplifyTrip Docs`;
	const docsUrl = process.env.NEXT_PUBLIC_DOCS_URL;
	const pathname = [lang, ...(mdxPath || [])].join('/');
	return {
		title,
		description,
		applicationName: 'SimplifyTrip Docs',
		icons: [
			{ url: '/favicon-16x16.png', sizes: '16x16', type: 'image/png' },
			{ url: '/favicon-32x32.png', sizes: '32x32', type: 'image/png' },
		],
		openGraph: {
			title,
			description,
			locale: lang,
			...(docsUrl && {
				url: `${docsUrl}/${pathname}`,
				images: [`${docsUrl}/api/og?title=${encodeURIComponent(title)}`],
			}),
		},
	};
}

const Wrapper = useMDXComponents().wrapper;

export default async function Page({ params }: PageProps) {
	const { page: { default: Content, toc, metadata, sourceCode } } = await loadDocsPage(params);

	return (
		<Wrapper toc={toc} metadata={metadata} sourceCode={sourceCode}>
			<Content />
		</Wrapper>
	);
}
