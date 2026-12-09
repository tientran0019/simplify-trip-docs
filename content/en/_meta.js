export default {
	'*': {
		theme: {
			// layout: 'full',
			toc: true,
		},
	},
	index: {
		title: 'Introduction',
	},
	'sing-up': {
		title: 'Sign up',
	},
	'create-institution': {
		title: 'Create institution',
	},
	'institution': {
		title: 'Institution management',
	},
	'developers': {
		title: 'Developers',
		// theme: {
		// 	typesetting: 'article',
		// },
	},
	'workflows': {
		title: 'Workflows',
		theme: {
			"layout": "default",
			breadcrumb: true,
			// "toc": false,
			// "sidebar": false
		}
	},
	'api-list': {
		title: 'API list',
		theme: {
			"layout": "default",
			breadcrumb: true,
			toc: true,
			sidebar: true,
			// "toc": false,
			// "sidebar": false
		}
	},
	'webhooks': {
		title: 'Webhooks',
	},
	'---': {
		type: 'separator',
		//  title: 'Khác',
	},
	'errors': {
		title: 'Errors',
	},
	'rate-limit': {
		title: 'Request Rate Limit',
	},
	'frequently-questions': {
		title: 'Frequently asked questions',
	},
	'signature-generator': {
		title: 'Signature generator',
	},
	'about': {
		title: 'About',
	},
	company: {
		title: 'SimplifyTrip',
		type: 'menu',
		items: {
			web: {
				title: 'Website ↗',
				'href': `${process.env.NEXT_PUBLIC_WEB_URL}`,
			},
			partners: {
				title: 'Partner portal ↗',
				'href': `${process.env.NEXT_PUBLIC_PARTNERS_URL}`,
			},
			contact: {
				title: 'Support ↗',
				'href': 'https://support.simplifytrip.com/',
			},
			apis: {
				title: 'APIs ↗',
				'href': `${process.env.NEXT_PUBLIC_PARTNERS_API_URL}/api`,
			},
		}
	},
	404: {
		type: 'page',
		display: 'hidden',
		theme: {
			sidebar: false
		}
	},
};
