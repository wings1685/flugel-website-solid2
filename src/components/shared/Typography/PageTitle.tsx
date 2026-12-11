import { Icon } from "../Utils";
import type { ComponentProps } from "solid-js";
import type { DeepGuard, DomAttributes } from "@/_global/types/types";
import "./PageTitle.sass";

type IconProps = Pick<ComponentProps<typeof Icon>, 'type'>;
type Props = DomAttributes['h'] & {
	icon: IconProps['type'];
};

export default function PageTitle(props: DeepGuard<Props>) {
	return (
		<h1 class="page_title">
			<Icon type={ props.icon } />
			<span>{ props.children }</span>
		</h1>
	)
}
