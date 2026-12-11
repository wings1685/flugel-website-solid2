import type { DeepGuard, DomAttributes } from "@/_global/types/types";
import "./VerticalList.sass";

export default function VerticalList(props: DeepGuard<DomAttributes['ul']>) {
	return (
		<ul { ...props } class={ [ 'vertical_list', props.class ] }>
			{ props.children }
		</ul>
	)
}
