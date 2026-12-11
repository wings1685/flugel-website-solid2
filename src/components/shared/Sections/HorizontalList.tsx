import type { DeepGuard, DomAttributes } from "@/_global/types/types";
import "./HorizontalList.sass";

export default function HorizontalList(props: DeepGuard<DomAttributes['ul']>) {
	return (
		<ul { ...props } class={ [ 'horizontal_list', props.class ] }>
			{ props.children }
		</ul>
	)
}
