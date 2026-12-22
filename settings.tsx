import type { Context } from "@earendil-works/pi-roam/v1";
import { CheckIcon, ErrorLine, useAction, useMe, useMessages } from "@earendil-works/pi-roam/v1/web";
import { useId } from "react";
import { Theme, usePreference } from "./bindings.ts";
import { messages } from "./messages.ts";
import { Density, densities, Look, type Palette, palettes, Width, widths } from "./preferences.ts";
import { type Layout, Preview, type RowIcon, SettingIcon } from "./preview.tsx";
import styles from "./settings.module.css";

export function usePalette() {
	const me = useMe();
	const [saved, set, known] = usePreference(Look);
	const initial = known && me?.kind === "person" && me.owner ? "jade" : "original";
	return [saved === "initial" ? initial : saved, set] as const;
}

const modes = ["system", "light", "dark"] as const;
type Option = Palette | (typeof modes)[number] | (typeof densities)[number] | (typeof widths)[number];

function Choices<T extends Option>({
	label,
	options,
	binding,
	preview,
	icon,
}: {
	label: string;
	options: readonly T[];
	binding: readonly [T, (value: T, ctx: Context) => Promise<void>, boolean?];
	preview?: Layout;
	icon?: RowIcon;
}) {
	const { t } = useMessages(messages);
	const [value, set] = binding;
	const action = useAction();
	const name = useId();
	return (
		<fieldset className={styles.group} data-refined-row={icon}>
			<legend>
				{icon && <SettingIcon kind={icon} />}
				{label}
			</legend>
			<div className={preview ? styles.previews : styles.segment}>
				{options.map((option) => (
					<label className={styles.option} key={option} data-refined-choice={option}>
						<input
							type="radio"
							name={name}
							value={option}
							checked={value === option}
							onChange={() => void action.overlap((ctx) => set(option, ctx))}
						/>
						{preview && <Preview palette={option as Palette} layout={preview} />}
						<span className={styles.label}>
							{t(option as Option)}
							{preview && value === option && <CheckIcon />}
						</span>
					</label>
				))}
			</div>
			<ErrorLine text={action.error} />
		</fieldset>
	);
}

export function AppearancePanel() {
	const { t } = useMessages(messages);
	const palette = usePalette();
	const mode = usePreference(Theme);
	const density = usePreference(Density);
	const width = usePreference(Width);
	return (
		<div className={styles.panel} data-refined-settings="">
			<Choices
				label={t("palette")}
				options={palettes}
				binding={palette}
				preview={{ density: density[0], width: width[0] }}
			/>
			<Choices label={t("mode")} options={modes} binding={mode} icon="mode" />
			{palette[0] !== "original" && (
				<>
					<Choices label={t("density")} options={densities} binding={density} icon="density" />
					<Choices label={t("width")} options={widths} binding={width} icon="width" />
				</>
			)}
		</div>
	);
}
