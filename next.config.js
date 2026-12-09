import nextra from "nextra"
import * as codeHike from "@code-hike/mdx"
import remarkApiList from './src/remark-api-list.js'
import path from 'node:path'

/** @type {import('codehike/mdx').CodeHikeConfig} */
const chConfig = {
	// components: { code: "Code" },
	syntaxHighlighting: {
		theme: "material-default",
	},
	showCopyButton: true,
	lineNumbers: true,
	theme: "material-default",
	skipLanguages: ["mermaid"],
	staticMediaQuery: "not screen, (max-width: 768px)",
	autoImport: true,
	autoLink: false,
}

const withNextra = nextra({
	defaultShowCopyCode: true,
	mdxOptions: {
		remarkPlugins: [
			remarkApiList,
			[
				codeHike.remarkCodeHike,
				chConfig
			]
		]
	}
})

export default withNextra({
	webpack(config) {
		config.module.rules.push({
			test: /content[\\/](en|vi)[\\/]api-list\.mdx$/,
			use: [path.resolve('src/api-list-dependencies.cjs')],
		})
		// Code Hike emits this import for interactive examples in server-rendered MDX.
		config.resolve.alias['@code-hike/mdx/dist/components.cjs.js$'] =
			path.resolve('src/components/CodeHike.tsx')
		return config
	},
	i18n: {
		locales: ['en', 'vi'],
		defaultLocale: 'en',
	},
	images: {
		qualities: [75, 100],
	},
	typescript: {
		ignoreBuildErrors: true,
	},
});
