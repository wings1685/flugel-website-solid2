import { dynamic } from "@solidjs/web";
import type { DeepGuard, DomAttributes } from "@/_global/types/types";
import "./Paragraph.sass";

type Props = (DomAttributes['p'] & {
	as?: 'p';
}) | (DomAttributes['div'] & {
	as: 'div';
});

export default function Paragraph(props: DeepGuard<Props>) {
	const Component = dynamic(() => props.as ?? 'p');

	return (
		<Component { ...props } class={ [ 'paragraph', props.class ] }>{ props.children }</Component>
	)
}
