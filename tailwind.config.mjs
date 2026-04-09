/** @type {import('tailwindcss').Config} */
export default {
	content: ['./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}'],
	theme: {
		extend: {
			colors: {
				skilliaz: {
					blue: '#00A9E0',
					yellow: '#FFD100',
					black: '#2D2926',
                    white: '#FFFFFF',
				},
			},
			fontFamily: {
				brand: ['avenir', 'silka'], 
			},
		},
	},
	plugins: [],
};