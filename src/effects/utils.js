export const $ = (q, e = document) => e.querySelector(q);
export const $$ = (q, e = document) => [...e.querySelectorAll(q)];
export const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
export const root = document.documentElement;
export const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;
export const finePointer = matchMedia("(hover: hover) and (pointer: fine)").matches;
