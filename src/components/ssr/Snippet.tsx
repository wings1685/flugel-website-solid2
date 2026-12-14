import { ssr } from "@solidjs/web";
import type { JSX } from "solid-js/types/jsx.js";

type Props = {
	rawHtml: string;
};

export default function Snippet(props: Props) {
	return ssr(props.rawHtml) as unknown as JSX.Element;
};
