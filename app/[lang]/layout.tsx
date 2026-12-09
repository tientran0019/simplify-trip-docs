import '@code-hike/mdx/styles';
import '../global.css';

import type { ReactNode } from 'react';
import Image from 'next/image';
import { notFound } from 'next/navigation';
import { Head } from 'nextra/components';
import { getPageMap } from 'nextra/page-map';
import { Layout, Navbar, ThemeSwitch } from 'nextra-theme-docs';
import Button from 'src/components/Button';
import Footer from 'src/components/Footer';
import LastUpdated from './last-updated';

const i18n = [
	{ locale: 'vi', name: 'Tiếng Việt' },
	{ locale: 'en', name: 'English' },
];

export default async function DocsLayout({ children, params }: {
	children: ReactNode;
	params: Promise<{ lang: string }>;
}) {
	const { lang } = await params;
	if (lang !== 'en' && lang !== 'vi') notFound();

	const navbar = (
		<Navbar
			logoLink={`/${lang}`}
			logo={
				<div className="flex items-center">
					<Image src="/logo-full.png" width={105} height={0} alt="SimplifyTrip" />
					<span className="mx-2">|</span>
					<span>{lang === 'vi' ? 'Tích hợp API' : 'API Integration'}</span>
				</div>
			}
		>
			<div className="ml-4 hidden lg:block">
				<a href={`${process.env.NEXT_PUBLIC_PARTNERS_URL}/login`} target="_blank">
					<Button>{lang === 'vi' ? 'Đăng nhập' : 'Sign in'}</Button>
				</a>
				<a href={`${process.env.NEXT_PUBLIC_PARTNERS_URL}/sign-up`} target="_blank">
					<Button variant="outline" className="ml-4">{lang === 'vi' ? 'Đăng ký' : 'Sign up'}</Button>
				</a>
			</div>
			<ThemeSwitch lite className="!bg-transparent p-0 [&_span]:hidden [&_svg]:size-4" />
		</Navbar>
	);

	return (
		<html lang={lang} suppressHydrationWarning>
			<Head color={{ hue: 134, saturation: 40, lightness: 40 }} backgroundColor={{ dark: "rgb(25, 25, 25)" }} />
			<body>
				<Layout
					pageMap={await getPageMap(`/${lang}`)}
					navbar={navbar}
					footer={<Footer locale={lang} />}
					i18n={i18n}
					nextThemes={{ defaultTheme: 'light' }}
					sidebar={{ defaultMenuCollapseLevel: 1 }}
					lastUpdated={<LastUpdated lang={lang} />}
					editLink={null}
					feedback={{ content: null }}
				>
					{children}
				</Layout>
			</body>
		</html>
	);
}
