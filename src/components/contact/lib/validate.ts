export const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
export const isName = (v: string) => v.trim().length >= 2;
export const isEmail = (v: string) => EMAIL_RE.test(v.trim());
export const isMessage = (v: string) => v.trim().length >= 3;
