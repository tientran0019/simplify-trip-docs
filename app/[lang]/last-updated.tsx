'use client';

export default function LastUpdated({ lang, date }: { lang: 'en' | 'vi'; date?: Date }) {
	if (!date) return null;

	const formattedDate = date.toISOString().slice(0, 10);
	return (
		<time dateTime={formattedDate}>
			{lang === 'vi' ? 'Cập nhật lần cuối' : 'Last updated on'} {formattedDate}
		</time>
	);
}
