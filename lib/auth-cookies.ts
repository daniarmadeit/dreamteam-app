export const ACCESS_TOKEN_COOKIE = 'sb-access-token'
export const REFRESH_TOKEN_COOKIE = 'sb-refresh-token'

const COOKIE_MAX_AGE = 60 * 60 * 24 * 7

export function setAuthCookies(accessToken: string, refreshToken: string) {
  if (typeof document === 'undefined') {
    return
  }

  document.cookie = `${ACCESS_TOKEN_COOKIE}=${accessToken}; Path=/; Max-Age=${COOKIE_MAX_AGE}; SameSite=Lax`
  document.cookie = `${REFRESH_TOKEN_COOKIE}=${refreshToken}; Path=/; Max-Age=${COOKIE_MAX_AGE}; SameSite=Lax`
}

export function clearAuthCookies() {
  if (typeof document === 'undefined') {
    return
  }

  document.cookie = `${ACCESS_TOKEN_COOKIE}=; Path=/; Max-Age=0; SameSite=Lax`
  document.cookie = `${REFRESH_TOKEN_COOKIE}=; Path=/; Max-Age=0; SameSite=Lax`
}
