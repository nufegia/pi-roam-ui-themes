import { defineFacet, Translations } from "@earendil-works/pi-roam/v1";
import { type Command, command, PluginTexts, pageHold, useCommand, useMe } from "@earendil-works/pi-roam/v1/web";
import { openModalRoute } from "@earendil-works/pi-roam/v1/web/kit";
import { useLayoutEffect } from "react";
import { sections, settingsRoute, usePreference } from "./bindings.ts";
import { messages, pluginTitles } from "./messages.ts";
import { refined } from "./plugin.ts";
import { Density, Width } from "./preferences.ts";
import { AppearancePanel, usePalette } from "./settings.tsx";
import { ThemeIcon } from "./theme-icon.tsx";
import "./palette.module.css";
import "./typography.module.css";
import "./workspace.module.css";
import "./home.module.css";
import "./conversation.module.css";

const section = "roam-refined";
const OpenRefined: Command = {
	id: refined.id("appearance"),
	title: messages.message("open"),
	searchTerms: [
		messages.message("title"),
		messages.message("pluginTitle"),
		messages.message("brand"),
		messages.message("previous"),
		messages.message("appearance"),
		messages.message("palette"),
		messages.message("density"),
		messages.message("width"),
	],
	icon: ThemeIcon,
};

function openRefined() {
	openModalRoute(settingsRoute, [section]);
}

// One hold per page. Restoring Original removes all selectors, including portal styles.
// No changes to the app's scheme, native title bar measurements, draft or conversation state.
function Appearance() {
	const me = useMe();
	return me?.kind === "person" ? <PersonalAppearance key={me.person} /> : null;
}

function PersonalAppearance() {
	const [palette] = usePalette();
	const [density] = usePreference(Density);
	const [width] = usePreference(Width);
	useCommand(OpenRefined, openRefined);
	useLayoutEffect(() => {
		if (palette === "original") return;
		const { dataset } = document.documentElement;
		dataset.refined = palette;
		dataset.refinedDensity = density;
		dataset.refinedWidth = width;
		return () => {
			delete dataset.refined;
			delete dataset.refinedDensity;
			delete dataset.refinedWidth;
		};
	}, [palette, density, width]);
	return null;
}

export default defineFacet((_host, self) => {
	self.contribute(Translations, messages.translations);
	self.contribute(PluginTexts, pluginTitles);
	self.contribute(sections, [
		{
			name: section,
			title: messages.message("title"),
			icon: ThemeIcon,
			component: AppearancePanel,
		},
	]);
	command(self, OpenRefined);
	pageHold(self, Appearance);
});
