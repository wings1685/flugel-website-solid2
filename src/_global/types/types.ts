import type { JSX } from "@solidjs/web";

export type DomAttributes = {
	div: JSX.IntrinsicElements['div'];
	section: JSX.IntrinsicElements['section'];
	a: JSX.IntrinsicElements['a'];
	h: JSX.IntrinsicElements['h1'];
	p: JSX.IntrinsicElements['p'];
	ul: JSX.IntrinsicElements['ul'];
};

export type Sizes = 'small' | 'medium' | 'large' | 'extrasmall' | 'extralarge' | 'none';
export type Directions = 'left' | 'center' | 'right' | 'justify';

export type DeepGuard<T> = {
	readonly [K in keyof T]: T[K] extends object
		? DeepGuard<T[K]>
		: T[K];
};
