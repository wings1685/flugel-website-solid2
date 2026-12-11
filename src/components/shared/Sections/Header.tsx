import { useLocation } from "@solidjs/router";
import { createMemo } from "solid-js";
import { useStore } from "@/_global/piquo";
import { Glass } from "./";
import "./Header.sass";

export default function Header() {
	const { navOpened, setNavOpened } = useStore('navOpened');

	const loc = useLocation();
	const page = createMemo(() => loc.pathname.replace(/\//g, '') || 'top');

	const handleClick = () => {
		setNavOpened(false);
	};
	const handleTouchEnd = () => {
		setNavOpened(!navOpened());
	};

	return (
		<header>
			<input type="checkbox" checked={ navOpened() } />
			<Glass as="a" mini isDark href="/" icon="home" onClick={ handleClick } class={ { active: page() === 'top' } }>
				<p>
					<span>Home</span>
				</p>
			</Glass>
			<Glass as="a" mini isDark href="/archives/" icon="folder" onClick={ handleClick } class={ { active: page() === 'archives' } }>
				<p>
					<span>Archives</span>
				</p>
			</Glass>
			<Glass as="a" mini isDark href="/types/" icon="code" onClick={ handleClick } class={ { active: page() === 'types' } }>
				<p>
					<span>Types</span>
				</p>
			</Glass>
			<Glass mini isDark id="btn_nav" onTouchEnd={ handleTouchEnd }>
				<span></span>
			</Glass>
		</header>
	)
}
