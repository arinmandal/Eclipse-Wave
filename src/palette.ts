// ─────────────────────────────────────────────────────────────
//  Eclipse Wave — Master Palette v3.0 (eye comfort)
//  Edit colors HERE only. Run `npm run build` to regenerate all
//  theme JSONs from this single source of truth.
//
//  Concept: every variant is one moment of a solar eclipse.
//  - Eclipse Wave: eclipse tide — night sky, violet eclipse keywords,
//                  wave-cyan functions, cream-moon strings (from the logo)
//  - Light:        first light — warm dawn paper, violet ink
//  - Midnight:     moon + aurora on OLED black, softened moonlight text
//  - Storm:        thunderstorm — cloud-grey sky, lightning-yellow keywords
//
//  The "Midnight recipe", shared by every variant:
//  - Body text ~10.5:1 (light: ~12.5:1) — soft, not glaring
//  - Syntax colors in one tight band (~6.6–8.8:1) so nothing shouts
//    and nothing hides; moderate saturation, no neon
//  - Comments ~3.9:1, line numbers ~2.6:1, operators muted
//  - Seamless chrome: status bar and activity bar share the editor
//    background, side panels are lifted only a hair
//  - One signature accent per variant, reused from a syntax color
// ─────────────────────────────────────────────────────────────

export interface Palette {
	bg: string;
	bgAlt: string;
	bgHover: string;
	bgActive: string;
	fg: string;
	fgMuted: string;
	fgSubtle: string;
	border: string;
	borderActive: string;
	cursor: string;
	selection: string;
	selectionHighlight: string;
	findMatch: string;
	findMatchHighlight: string;
	lineHighlight: string;
	statusBarBg: string;
	statusBarFg: string;
	activityBarBg: string;
	activityBarFg: string;
	activityBarBadgeBg: string;
	activityBarBadgeFg: string;
	tabActiveBg: string;
	tabActiveFg: string;
	tabInactiveBg: string;
	tabInactiveFg: string;
	tabActiveIndicator: string;
	keyword: string;
	func: string;
	string: string;
	variable: string;
	type: string;
	interface: string;
	attribute: string;
	operator: string;
	tag: string;
	module: string;
	comment: string;
	punctuation: string;
	termBlack: string;
	termRed: string;
	termGreen: string;
	termYellow: string;
	termBlue: string;
	termMagenta: string;
	termCyan: string;
	termWhite: string;
	termBrightBlack: string;
	termBrightRed: string;
	termBrightGreen: string;
	termBrightYellow: string;
	termBrightBlue: string;
	termBrightMagenta: string;
	termBrightCyan: string;
	termBrightWhite: string;
}

// ── 1. Eclipse Wave (Dark) — Eclipse Tide ──────────────────────
export const dark: Palette = {
	bg: "#12151F",
	bgAlt: "#0F121C",
	bgHover: "#1B1E28",
	bgActive: "#22252F",
	fg: "#CBC4B5",
	fgMuted: "#748D9C",
	fgSubtle: "#485C67",
	border: "#1A1D27",
	borderActive: "#54BAC7",
	cursor: "#54BAC7",
	selection: "#99A3EB33",
	selectionHighlight: "#99A3EB1C",
	findMatch: "#54BAC745",
	findMatchHighlight: "#54BAC722",
	lineHighlight: "#FFFFFF07",
	statusBarBg: "#12151F",
	statusBarFg: "#7A92A2",
	activityBarBg: "#12151F",
	activityBarFg: "#54BAC7",
	activityBarBadgeBg: "#54BAC7",
	activityBarBadgeFg: "#12151F",
	tabActiveBg: "#12151F",
	tabActiveFg: "#CBC4B5",
	tabInactiveBg: "#0F121C",
	tabInactiveFg: "#6D808D",
	tabActiveIndicator: "#54BAC7",
	keyword: "#99A3EB",
	func: "#54BAC7",
	string: "#C7AF7B",
	variable: "#A4B7C5",
	type: "#6FB592",
	interface: "#67B1E5",
	attribute: "#EA977A",
	operator: "#8C9AAA",
	tag: "#E67F90",
	module: "#CC97C5",
	comment: "#617787",
	punctuation: "#7D8B96",
	termBlack: "#282B35",
	termRed: "#E67F90",
	termGreen: "#6FB592",
	termYellow: "#C9A557",
	termBlue: "#67B1E5",
	termMagenta: "#99A3EB",
	termCyan: "#54BAC7",
	termWhite: "#A4B7C5",
	termBrightBlack: "#617787",
	termBrightRed: "#FE9CAB",
	termBrightGreen: "#85CDA9",
	termBrightYellow: "#DCBA74",
	termBrightBlue: "#80CAFE",
	termBrightMagenta: "#B5BCFF",
	termBrightCyan: "#6FD2E0",
	termBrightWhite: "#CBD7E0",
};

// ── 2. Eclipse Wave Light — First Light ────────────────────────
export const light: Palette = {
	bg: "#FAF7F2",
	bgAlt: "#F6F3EE",
	bgHover: "#F1EEE9",
	bgActive: "#EAE7E2",
	fg: "#312E3C",
	fgMuted: "#6D687C",
	fgSubtle: "#A49FB1",
	border: "#F2EFEA",
	borderActive: "#544CA6",
	cursor: "#544CA6",
	selection: "#544CA624",
	selectionHighlight: "#544CA614",
	findMatch: "#09618140",
	findMatchHighlight: "#09618122",
	lineHighlight: "#00000006",
	statusBarBg: "#FAF7F2",
	statusBarFg: "#656174",
	activityBarBg: "#FAF7F2",
	activityBarFg: "#544CA6",
	activityBarBadgeBg: "#544CA6",
	activityBarBadgeFg: "#FFFFFF",
	tabActiveBg: "#FAF7F2",
	tabActiveFg: "#312E3C",
	tabInactiveBg: "#F6F3EE",
	tabInactiveFg: "#6F6C7C",
	tabActiveIndicator: "#C18321",
	keyword: "#544CA6",
	func: "#096181",
	string: "#296A36",
	variable: "#973B5A",
	type: "#745C00",
	interface: "#046962",
	attribute: "#974D15",
	operator: "#656172",
	tag: "#B02C3F",
	module: "#7D4780",
	comment: "#716D7D",
	punctuation: "#676472",
	termBlack: "#312E3C",
	termRed: "#B02C3F",
	termGreen: "#296A36",
	termYellow: "#8E570D",
	termBlue: "#096181",
	termMagenta: "#544CA6",
	termCyan: "#046962",
	termWhite: "#726F7F",
	termBrightBlack: "#565362",
	termBrightRed: "#B93445",
	termBrightGreen: "#31703C",
	termBrightYellow: "#AB5620",
	termBrightBlue: "#00698B",
	termBrightMagenta: "#5B52AD",
	termBrightCyan: "#087069",
	termBrightWhite: "#918E9B",
};

// ── 3. Eclipse Wave Midnight — Moon & Aurora (OLED) ────────────
export const midnight: Palette = {
	bg: "#000000",
	bgAlt: "#07070A",
	bgHover: "#090909",
	bgActive: "#101010",
	fg: "#AFB8C6",
	fgMuted: "#718092",
	fgSubtle: "#465160",
	border: "#141414",
	borderActive: "#57B08E",
	cursor: "#57B08E",
	selection: "#CA84B033",
	selectionHighlight: "#CA84B01C",
	findMatch: "#44A9CC45",
	findMatchHighlight: "#44A9CC22",
	lineHighlight: "#FFFFFF07",
	statusBarBg: "#000000",
	statusBarFg: "#7A899C",
	activityBarBg: "#000000",
	activityBarFg: "#57B08E",
	activityBarBadgeBg: "#57B08E",
	activityBarBadgeFg: "#000000",
	tabActiveBg: "#000000",
	tabActiveFg: "#AFB8C6",
	tabInactiveBg: "#07070A",
	tabInactiveFg: "#6E7989",
	tabActiveIndicator: "#57B08E",
	keyword: "#9F93DA",
	func: "#44A9CC",
	string: "#57B08E",
	variable: "#9DA9B9",
	type: "#CA84B0",
	interface: "#7EA1D5",
	attribute: "#D29171",
	operator: "#858F9C",
	tag: "#D77377",
	module: "#C8A04E",
	comment: "#5D6C7E",
	punctuation: "#76808C",
	termBlack: "#161616",
	termRed: "#D77377",
	termGreen: "#57B08E",
	termYellow: "#B9974A",
	termBlue: "#7EA1D5",
	termMagenta: "#CA84B0",
	termCyan: "#44A9CC",
	termWhite: "#9DA9B9",
	termBrightBlack: "#5D6C7E",
	termBrightRed: "#F38D8F",
	termBrightGreen: "#6DC6A3",
	termBrightYellow: "#CEAD67",
	termBrightBlue: "#96B8ED",
	termBrightMagenta: "#E49BC8",
	termBrightCyan: "#60C1E4",
	termBrightWhite: "#C1C8D3",
};

// ── 4. Eclipse Wave Storm — Thunderstorm (cloud grey) ──────────
export const storm: Palette = {
	bg: "#22252B",
	bgAlt: "#1F2228",
	bgHover: "#2B2E34",
	bgActive: "#32353B",
	fg: "#CCD7DF",
	fgMuted: "#8399AA",
	fgSubtle: "#556773",
	border: "#2A2D33",
	borderActive: "#DCC15F",
	cursor: "#DCC15F",
	selection: "#C8A7E233",
	selectionHighlight: "#C8A7E21C",
	findMatch: "#65C6DD45",
	findMatchHighlight: "#65C6DD22",
	lineHighlight: "#FFFFFF07",
	statusBarBg: "#22252B",
	statusBarFg: "#899FB0",
	activityBarBg: "#22252B",
	activityBarFg: "#DCC15F",
	activityBarBadgeBg: "#DCC15F",
	activityBarBadgeFg: "#22252B",
	tabActiveBg: "#22252B",
	tabActiveFg: "#CCD7DF",
	tabInactiveBg: "#1F2228",
	tabInactiveFg: "#7A8C9A",
	tabActiveIndicator: "#DCC15F",
	keyword: "#DCC15F",
	func: "#65C6DD",
	string: "#8BC8A9",
	variable: "#B4C6D5",
	type: "#C8A7E2",
	interface: "#90BAED",
	attribute: "#F0A881",
	operator: "#97AAB8",
	tag: "#F68A9B",
	module: "#E4A1BE",
	comment: "#74828D",
	punctuation: "#8D97A0",
	termBlack: "#383B41",
	termRed: "#F68A9B",
	termGreen: "#8BC8A9",
	termYellow: "#D9B465",
	termBlue: "#90BAED",
	termMagenta: "#C8A7E2",
	termCyan: "#65C6DD",
	termWhite: "#B4C6D5",
	termBrightBlack: "#74828D",
	termBrightRed: "#FEB2BC",
	termBrightGreen: "#A2E0BF",
	termBrightYellow: "#EDCA83",
	termBrightBlue: "#B3D3FF",
	termBrightMagenta: "#E3C2FE",
	termBrightCyan: "#81E0F7",
	termBrightWhite: "#DEE9F2",
};
