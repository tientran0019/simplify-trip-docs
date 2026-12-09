'use client';

import { useEffect, useState } from 'react';

export default function CopyToClipboard({ value, className }: { value: string; className?: string }) {
	const [copied, setCopied] = useState(false);

	useEffect(() => {
		if (!copied) return;
		const timer = window.setTimeout(() => setCopied(false), 1500);
		return () => window.clearTimeout(timer);
	}, [copied]);

	return (
		<button
			type="button"
			className={className}
			aria-label={copied ? 'Copied' : 'Copy to clipboard'}
			onClick={async () => {
				try {
					await navigator.clipboard.writeText(value);
					setCopied(true);
				} catch {
					setCopied(false);
				}
			}}
		>
			{copied ? '✓' : '⧉'}
		</button>
	);
}
