export const prerender = true
export const trailingSlash = 'always' as const

export const load = () => {
	return { to: '/handbook/rfcs/incentive-economy/' }
}
