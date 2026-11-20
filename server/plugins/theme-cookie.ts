import { defineNitroPlugin } from 'nitropack/runtime'

export default defineNitroPlugin((nitroApp) => {
  nitroApp.hooks.hook('render:html', (htmlContext, { event }) => {
    try {
      const cookies = event?.node?.req?.headers?.cookie || ''
      const themeMatch = cookies.match(/(?:^|;\s*)resux_hassan_theme=([^;]*)/)
      const theme = themeMatch ? decodeURIComponent(themeMatch[1]) : 'light'
      if (theme === 'dark') {
        htmlContext.htmlAttrs.push('data-theme="dark"')
      } else {
        htmlContext.htmlAttrs.push('data-theme="light"')
      }
    } catch {}
  })
})
