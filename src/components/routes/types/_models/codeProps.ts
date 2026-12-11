export const codes = {
	icon: `const icons = {
  home: 'house',
  ...
  arrow: 'circle-right',
  code: 'code',
} as const;
export type Icons = keyof typeof icons;

export type Props = {
  type: Icons;
}

export default function Icon(props: DeepGuard<Props>) {
  return (
    &lt;i class={ \`icon fa-solid fa-\${icons[props.type]}\` }&gt;&lt;/i&gt;
  )
}`,
	types: `import type { JSX } from "@solidjs/web";

export type DomAttributes = {
  div: JSX.IntrinsicElements['div'];
  section: JSX.IntrinsicElements['section'];
  a: JSX.IntrinsicElements['a'];
  h: JSX.IntrinsicElements['h1'];
  p: JSX.IntrinsicElements['p'];
  ul: JSX.IntrinsicElements['ul'];
};

export type Sizes = 'small' | 'medium' | 'large' | 'extrasmall' | 'extralarge' | 'none';
export type Directions = 'left' | 'center' | 'right' | 'justify';`,
	group: `type Props = DomAttributes['div'] & {
  direction?: Directions;
  marginSize?: Extract<Sizes, 'small' | 'medium' | 'large' | 'none'>;
}`,
	pageTitle: `type IconProps = Pick<ComponentProps<typeof Icon>, 'type'>;
type Props = DomAttributes['h'] & {
  icon: IconProps['type'];
};

export default function PageTitle(props: DeepGuard<Props>) {
  return (
    &lt;h1 class="page_title"&gt;
      &lt;Icon type={ props.icon } /&gt;
      &lt;span&lt;{ props.children }&lt;/span&gt;
    &lt;/h1&gt;
  )
}`
} as const;
