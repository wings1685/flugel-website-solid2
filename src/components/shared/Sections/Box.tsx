import type { DeepGuard, DomAttributes } from "@/_global/types/types";
import "./Box.sass";

export default function Box(props: DeepGuard<DomAttributes['div']>) {
	return (
		<div { ...props } class={ [ 'box', props.class ] }>
			{ props.children }
		</div>
	)
}
