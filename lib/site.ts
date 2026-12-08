// Every absolute URL and contact address on the marketing site comes from here, so moving
// from a free subdomain (e.g. *.netlify.app) to a real domain is an env change only.

const trimSlash = (url: string) => url.replace(/\/+$/, '')

/** This marketing site, e.g. https://reacly.netlify.app */
export const SITE_URL = trimSlash(process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:5000')

/** The dashboard app (sign-up, widget script), e.g. https://reacly-app.netlify.app */
export const APP_URL = trimSlash(process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000')

export const SIGN_UP_URL = `${APP_URL}/sign-up`

/** Where people reach you. Use your own inbox until you have a domain with email. */
export const SUPPORT_EMAIL = process.env.NEXT_PUBLIC_SUPPORT_EMAIL || 'hello@reacly.io'

export const EXTRA_SITES_MAILTO = `mailto:${SUPPORT_EMAIL}?subject=${encodeURIComponent('More sites on Reacly')}`
