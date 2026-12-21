/**
 * Возвращает построитель URL для файлов из public/ с учётом app.baseURL.
 * На GitHub Pages проект открывается из подкаталога /Frontend---/, поэтому
 * корневые пути вида /icons/... без префикса работать не будут.
 */
export function useAssetUrl() {
  const config = useRuntimeConfig()
  const rawBase = config.app.baseURL || '/'
  const base = rawBase.endsWith('/') ? rawBase : `${rawBase}/`

  return (path: string): string => `${base}${path.replace(/^\/+/, '')}`
}
