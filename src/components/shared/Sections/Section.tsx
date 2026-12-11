import type { DeepGuard, DomAttributes } from "@/_global/types/types";
import "./Section.sass";

export default function Section(props: DeepGuard<DomAttributes['section']>) {
	return (
		<section { ...props } class={ [ 'section', props.class ] }>{props.children}</section>
	)
}
