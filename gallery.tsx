// The themes to pick from: the gallery in the person's settings, and the command menu's page.

import { rankLabel } from "@earendil-works/pi-roam/v1/mentions";
import { CheckIcon, ErrorLine, SearchField, useAction, useMessages } from "@earendil-works/pi-roam/v1/web";
import { CommandGroup, CommandItem, useCommandMenuQuery } from "@earendil-works/pi-roam/v1/web/commands";
import { type CSSProperties, useState } from "react";
import styles from "./gallery.module.css";
import { messages } from "./messages.ts";
import { type Appearance, type LumisTheme, THEMES } from "./palette.ts";
import { drawnAppearance, type Themes, useThemes } from "./use-themes.ts";

/** The themes of `appearance` whose name matches `query`, in their order. */
function matching(appearance: Appearance, query: string): readonly LumisTheme[] {
	return THEMES.filter((theme) => theme.appearance === appearance && rankLabel(query, theme.label) > 0);
}

/** The appearances, the one the page shows first. */
const orderOf = (shown: Appearance): readonly Appearance[] =>
	shown === "dark" ? ["dark", "light"] : ["light", "dark"];

/** The gallery: a search over every theme, the picked one of each appearance checked. */
export function ThemeGallery() {
	const themes = useThemes();
	const [query, setQuery] = useState("");
	// The groups keep their places while the gallery is open: a pick that changes the appearance moves no card.
	const [order] = useState(() => orderOf(drawnAppearance()));
	const { t } = useMessages(messages);
	const action = useAction();
	const groups = order.map((appearance) => ({
		appearance,
		found: matching(appearance, query),
		own: rankLabel(query, t("piDefault")) > 0,
	}));
	return (
		<div className={styles.gallery} data-lumis-gallery="">
			<p className={styles.hint}>{t("hint")}</p>
			<SearchField autoFocus={false} onChange={setQuery} placeholder={t("search")} value={query} />
			<ErrorLine text={action.error} />
			{groups.every(({ found, own }) => found.length === 0 && !own) && <p className={styles.hint}>{t("none")}</p>}
			{groups.map(({ appearance, found, own }) =>
				found.length === 0 && !own ? null : (
					<section aria-label={t(appearance)} key={appearance}>
						<h3 className={styles.heading}>{t(appearance)}</h3>
						<div className={styles.grid}>
							{own && (
								<Card
									id=""
									label={t("piDefault")}
									onPick={() => action.run((ctx) => themes.pick(appearance, "", ctx))}
									picked={themes.picks[appearance] === ""}
								/>
							)}
							{found.map((theme) => (
								<Card
									id={theme.id}
									key={theme.id}
									label={theme.label}
									onPick={() => action.run((ctx) => themes.pick(appearance, theme.id, ctx))}
									picked={themes.picks[appearance] === theme.id}
									theme={theme}
								/>
							))}
						</div>
					</section>
				),
			)}
		</div>
	);
}

/** The colors a card shows as dots, in their order. */
const DOTS = ["keyword", "function", "string", "number", "type"] as const;

/** One theme, drawn in its own colors; without one, in the page's. */
function Card(props: {
	readonly id: string;
	readonly label: string;
	readonly theme?: LumisTheme;
	readonly picked: boolean;
	readonly onPick: () => void;
}) {
	const { theme } = props;
	const look: CSSProperties | undefined = theme && {
		backgroundColor: theme.colors.background,
		color: theme.colors.foreground,
	};
	return (
		<button
			aria-pressed={props.picked}
			className={styles.card}
			data-lumis-theme={props.id}
			onClick={props.onPick}
			style={look}
			type="button"
		>
			<span className={styles.name}>
				<span className={styles.label}>{props.label}</span>
				{props.picked && <CheckIcon />}
			</span>
			<span aria-hidden="true" className={styles.dots}>
				{theme && DOTS.map((dot) => <span key={dot} style={{ backgroundColor: theme.colors[dot] }} />)}
			</span>
		</button>
	);
}

/** The command menu's page: the same choices as a list the menu's field filters. */
export function ThemeMenuPage() {
	const query = useCommandMenuQuery();
	const themes = useThemes();
	return orderOf(themes.shown).map((appearance) => (
		<MenuGroup appearance={appearance} key={appearance} query={query} themes={themes} />
	));
}

function MenuGroup(props: { readonly appearance: Appearance; readonly query: string; readonly themes: Themes }) {
	const { appearance, query, themes } = props;
	const { t } = useMessages(messages);
	const action = useAction();
	const own = { id: "", label: t("piDefault") };
	const choices = [...(rankLabel(query, own.label) > 0 ? [own] : []), ...matching(appearance, query)];
	if (choices.length === 0) return null;
	return (
		<CommandGroup title={messages.message(appearance)}>
			{choices.map(({ id, label }) => (
				<CommandItem
					icon={themes.picks[appearance] === id ? CheckIcon : undefined}
					key={id}
					onPick={() => action.run((ctx) => themes.pick(appearance, id, ctx))}
					title={label}
				/>
			))}
		</CommandGroup>
	);
}
