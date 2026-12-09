export default {
	'*': {
		theme: {
			// layout: 'full',
			toc: true,
		},
	},
	index: {
		title: 'Giới thiệu',
	},
	'sing-up': {
		title: 'Đăng ký tài khoản',
	},
	'create-institution': {
		title: 'Tạo tổ chức',
	},
	'institution': {
		title: 'Quản lý tổ chức',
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
		title: 'Danh sách APIs',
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
		title: 'Các câu hỏi thường gặp',
	},
	'signature-generator': {
		title: 'Trình tạo Signature',
	},
	'about': {
		title: 'About',
	},
	company: {
		title: 'SimplifyTrip',
		type: 'menu',
		items: {
			web: {
				title: 'Trang chủ ↗',
				'href': `${process.env.NEXT_PUBLIC_WEB_URL}`,
			},
			partners: {
				title: 'Trang đối tác ↗',
				'href': `${process.env.NEXT_PUBLIC_PARTNERS_URL}`,
			},
			contact: {
				title: 'Hỗ trợ ↗',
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
