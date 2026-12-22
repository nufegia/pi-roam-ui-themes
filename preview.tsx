import type { densities, Palette, widths } from "./preferences.ts";
import styles from "./settings.module.css";

export type Layout = {
	density: (typeof densities)[number];
	width: (typeof widths)[number];
};

// Illustrate the actual palette with semantic colors. All tiles follow the selected
// layout, except Original which is always the host's own arrangement.
export function Preview({ palette, layout }: { palette: Palette; layout: Layout }) {
	const original = palette === "original";
	const compact = !original && layout.density === "compact";
	const column = original ? 100 : { narrow: 78, standard: 100, wide: 116 }[layout.width];
	const left = 114 - column / 2;
	const lineHeight = compact ? 6 : 8;
	const rowHeight = compact ? 11 : 14;
	const radius = original ? 1 : 4;
	return (
		<svg
			viewBox="0 0 180 114"
			aria-hidden="true"
			focusable="false"
			className={styles.sample}
			data-refined-sample={palette}
		>
			<rect width="48" height="114" fill="var(--rr-rail)" />
			<path d="M48 0v114" stroke="var(--panel-line)" strokeWidth=".6" />
			<rect
				x="5"
				y="7"
				width="38"
				height="11"
				rx={radius}
				fill="var(--rr-card)"
				stroke="var(--panel-line)"
				strokeWidth=".5"
			/>
			<path d="M10 12.5h5m-2.5-2.5v5" stroke="var(--rr-ink)" strokeLinecap="round" opacity=".65" />
			<rect x="18" y="11" width="14" height="3" rx="1.5" fill="var(--rr-ink)" opacity=".4" />
			<rect x="5" y="26" width="38" height={rowHeight - 2} rx={radius} fill="var(--rr-choice)" />
			<g fill="var(--rr-ink)">
				<rect x="10" y={24 + rowHeight / 2} width="23" height="3" rx="1.5" fill="var(--rr-accent)" opacity=".85" />
				<rect x="10" y={24 + 1.5 * rowHeight} width="28" height="3" rx="1.5" opacity=".26" />
				<rect x="10" y={24 + 2.5 * rowHeight} width="19" height="3" rx="1.5" opacity=".26" />
			</g>
			<g transform={`translate(${left},0)`}>
				<rect
					x={column * 0.48}
					y="16"
					width={column * 0.52}
					height="14"
					rx={original ? 1 : 6}
					fill="var(--rr-bubble)"
				/>
				<rect
					x={column * 0.55}
					y="21.5"
					width={column * 0.38}
					height="3"
					rx="1.5"
					fill="var(--rr-accent)"
					opacity=".68"
				/>
				<g fill="var(--rr-ink)">
					<rect y="40" width={column * 0.54} height="4.5" rx="2.25" opacity=".7" />
					<rect y={42 + lineHeight} width={column * 0.92} height="3" rx="1.5" opacity=".32" />
					<rect y={42 + lineHeight * 2} width={column * 0.78} height="3" rx="1.5" opacity=".32" />
					<rect y={42 + lineHeight * 3} width={column * 0.44} height="3" rx="1.5" opacity=".32" />
				</g>
				<rect
					y={compact ? 90 : 86}
					width={column}
					height={compact ? 14 : 18}
					rx={original ? 1 : 6}
					fill="var(--rr-card)"
					stroke="var(--panel-line)"
				/>
				<path
					d={compact ? "M6 97h5m-2.5-2.5v5" : "M6 95h5m-2.5-2.5v5"}
					stroke="var(--rr-dim)"
					strokeLinecap="round"
				/>
				<circle cx={column - 9} cy={compact ? 97 : 95} r="4.5" fill="var(--rr-accent)" />
			</g>
		</svg>
	);
}

export type RowIcon = "mode" | "density" | "width";

export function SettingIcon({ kind }: { kind: RowIcon }) {
	return (
		<svg
			className={styles.glyph}
			viewBox="0 0 20 20"
			aria-hidden="true"
			focusable="false"
			fill="none"
			stroke="currentColor"
			strokeWidth="1.55"
			strokeLinecap="round"
			strokeLinejoin="round"
		>
			{kind === "mode" && (
				<>
					<circle cx="10" cy="10" r="7.25" />
					<path fill="currentColor" stroke="none" d="M10 2.75a7.25 7.25 0 0 0 0 14.5Z" />
				</>
			)}
			{kind === "density" && <path d="M4 3.5v13M2 5.5l2-2 2 2M2 14.5l2 2 2-2M9 4h9M9 10h9M9 16h9" />}
			{kind === "width" && <path d="M2 4v12M18 4v12M5 10h10M7.5 7.5 5 10l2.5 2.5m5-5L15 10l-2.5 2.5" />}
		</svg>
	);
}
