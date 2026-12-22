import { defineFacet, plugin } from "@earendil-works/pi-roam/v1";
import type { Preferences } from "@earendil-works/pi-roam/v1/server/preferences";
import { Density, Look, Width } from "./preferences.ts";

// This is the public v1 registry reference, not a new provider. See bindings.ts.
const declarations: typeof Preferences = plugin("pi.preferences").registry("declarations", { version: 1 });

export default defineFacet((_host, self) => {
	self.contribute(declarations, [Look, Density, Width]);
});
