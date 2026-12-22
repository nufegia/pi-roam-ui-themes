// macOS may launch Pi with a different path casing to the installed runtime. In that
// case Pi 1.10 rejects its own file-based API exports at bundle time. Use the hosted
// v1 API to address the published contracts by name. Check the shapes against the
// published types at compile time. No extra provider, storage or user lookup.
import {
	type Context,
	checkValue,
	int,
	invalid,
	type JsonValue,
	method,
	obj,
	oneOf,
	PersonId,
	type Preference,
	plugin,
	Server,
	str,
	unknown,
	VIEW_ID_PATTERN,
} from "@earendil-works/pi-roam/v1";
import type { MyPreferences } from "@earendil-works/pi-roam/v1/preferences";
import { useHeld } from "@earendil-works/pi-roam/v1/web";
import type { MeModalRoute, Theme as PiTheme } from "@earendil-works/pi-roam/v1/web/chrome";
import type { PreferenceSections } from "@earendil-works/pi-roam/v1/web/preferences";
import { useCallback, useLayoutEffect, useRef } from "react";
import { messages } from "./messages.ts";

const chrome = plugin("pi.chrome");
const preferences = plugin("pi.preferences");

export const settingsRoute: typeof MeModalRoute = chrome.modalRoute("me");
export const sections: typeof PreferenceSections = preferences.registry("sections", { version: 1 });
export const Theme: typeof PiTheme = chrome.preference("theme", {
	version: 1,
	default: "system",
	schema: oneOf("system", "light", "dark"),
});

const record = obj({ version: int(), value: unknown() });
const mine: typeof MyPreferences = preferences.remote("mine", {
	version: 1,
	hostAddress: () => Server(),
	params: { key: str({ pattern: VIEW_ID_PATTERN }) },
	admission: obj({ person: PersonId }),
	state: { current: record },
	methods: { set: method(record) },
});
const fields = ["current"] as const;

// Stay on the last confirmed value during a brief disconnect. Validate the schema and
// version before reflecting any preference in document attributes.
export function usePreference<T extends JsonValue>(entry: Preference<T>) {
	const hold = useHeld(mine, { key: entry.name }, fields);
	const binding = hold.kind === "ready" ? hold.held : undefined;
	const current = binding?.data.current;
	const last = useRef<{ entry: Preference<T>; value: T } | undefined>(undefined);
	let value = entry.default;
	if (current) {
		if (current.version === entry.version && checkValue(entry.schema, current.value) === undefined)
			value = current.value as T;
	} else if (last.current?.entry === entry) value = last.current.value;
	useLayoutEffect(() => {
		if (current) last.current = { entry, value };
	}, [entry, current, value]);
	const save = binding?.plain.set;
	const set = useCallback(
		async (next: T, ctx: Context) => {
			if (!save) throw invalid("args", "preferences unavailable", { message: messages.message("offline") });
			await save({ version: entry.version, value: next }, ctx);
		},
		[entry, save],
	);
	return [value, set, current !== undefined || last.current?.entry === entry] as const;
}
