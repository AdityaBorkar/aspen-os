import {
	BuildingApartmentTwoIcon,
	CalendarCheckIcon,
	CalendarIcon,
	CheckTickCircleIcon,
	CheckTickSquareIcon,
	ClipboardCheckIcon,
	ClockIcon,
	CodeIcon,
	CurrencySignDollarIcon,
	DatabaseIcon,
	File02Icon,
	FileIcon,
	GitBranchIcon,
	GlobeIcon,
	GridDashboard02Icon,
	GridDashboardCircleIcon,
	HeartIcon,
	HomeIcon,
	InformationCircleIcon,
	KeyLeftIcon,
	LayerOneIcon,
	LayerThreeIcon,
	LayerTwoIcon,
	LayoutGridStackDownIcon,
	LockCloseIcon,
	MedicalCrossIcon,
	MedicinePillCapsuleIcon,
	NotificationBellOnIcon,
	Package01Icon,
	Piechart01Icon,
	ServerIcon,
	Settings01Icon,
	Share01Icon,
	ShieldCheckIcon,
	ShieldIcon,
	SidebarMenuIcon,
	SparkleAi01Icon,
	StethoscopeIcon,
	SyringeInjectionIcon,
	TagIcon,
	TruckIcon,
	UserIcon,
	UserPlusIcon,
} from "@pikaicons/core-free";
import { PikaIcon } from "@pikaicons/react";
import type { IconSvgElement } from "@pikaicons/react";
import * as serverCollections from "collections/server";
import { loader } from "fumadocs-core/source";
import type { LoaderPlugin } from "fumadocs-core/source";
import { createElement } from "react";
import type { ReactElement } from "react";
import { z } from "zod";

import { DOCS_ROUTE } from "./constants";

// Frontmatter `icon` keys predate the Pikaicons migration, so historic Tabler
// names are kept as keys and each renders its Pikaicons free equivalent.
const iconMap = new Map<string, IconSvgElement>([
	["IconBedDouble", MedicalCrossIcon],
	["IconBell", NotificationBellOnIcon],
	["IconBlocks", LayerThreeIcon],
	["IconBook", File02Icon],
	["IconBox", Package01Icon],
	["IconBuildingCommunity", BuildingApartmentTwoIcon],
	["IconBuildingFactory", BuildingApartmentTwoIcon],
	["IconCalculator", CurrencySignDollarIcon],
	["IconCalendarClock", CalendarCheckIcon],
	["IconCheckbox", CheckTickSquareIcon],
	["IconCircleSquare", GridDashboardCircleIcon],
	["IconClipboardCheck", ClipboardCheckIcon],
	["IconCode", CodeIcon],
	["IconDatabase", DatabaseIcon],
	["IconDeviceGamepad3", Settings01Icon],
	["IconEvent", CalendarIcon],
	["IconFileDescription", FileIcon],
	["IconFlaskConical", SyringeInjectionIcon],
	["IconGitBranch", GitBranchIcon],
	["IconHeartPulse", HeartIcon],
	["IconHexagonAsterisk", SparkleAi01Icon],
	["IconHexagons", LayerTwoIcon],
	["IconHierarchy2", LayoutGridStackDownIcon],
	["IconInfoCircle", InformationCircleIcon],
	["IconKey", KeyLeftIcon],
	["IconLayoutDashboard", GridDashboard02Icon],
	["IconList", SidebarMenuIcon],
	["IconListCheck", CheckTickCircleIcon],
	["IconListTree", SidebarMenuIcon],
	["IconLock", LockCloseIcon],
	["IconNotebook", File02Icon],
	["IconNumber123", TagIcon],
	["IconOverview", HomeIcon],
	["IconPackage", Package01Icon],
	["IconPackages", Package01Icon],
	["IconPill", MedicinePillCapsuleIcon],
	["IconReportAnalytics", Piechart01Icon],
	["IconServer", ServerIcon],
	["IconShield", ShieldIcon],
	["IconShieldCheck", ShieldCheckIcon],
	["IconShieldLock", LockCloseIcon],
	["IconSparkles", SparkleAi01Icon],
	["IconStack", LayerOneIcon],
	["IconStethoscope", StethoscopeIcon],
	["IconTimelineEventText", ClockIcon],
	["IconTruck", TruckIcon],
	["IconUsers", UserIcon],
	["IconUsersGroup", UserPlusIcon],
	["IconWorkflow", Share01Icon],
	["IconWorld", GlobeIcon],
]);

function resolveIcon(icon: string | undefined): ReactElement | undefined {
	if (!icon) {
		return undefined;
	}
	const iconData = iconMap.get(icon);
	if (!iconData) {
		console.warn(`[pikaicons] Unknown icon: ${icon}`);
		return undefined;
	}
	return createElement(PikaIcon, { icon: iconData });
}

const iconNameSchema = z.string();

function replaceIcon<TNode extends { icon?: unknown }>(node: TNode): TNode {
	const parsedIcon = iconNameSchema.safeParse(node.icon);
	if (parsedIcon.success || node.icon === undefined) {
		node.icon = resolveIcon(parsedIcon.success ? parsedIcon.data : undefined);
	}
	return node;
}

function pikaIconPlugin(): LoaderPlugin {
	return {
		name: "pika-icons",
		transformPageTree: {
			file: replaceIcon,
			folder: replaceIcon,
			separator: replaceIcon,
		},
	};
}

function displayTitlePlugin(): LoaderPlugin {
	return {
		name: "display-title",
		transformPageTree: {
			file(node, filePath) {
				if (!filePath) {
					return node;
				}
				const file = this.storage.read(filePath);
				if (file?.format === "page" && "display" in file.data && file.data.display !== undefined) {
					// SAFETY: the display frontmatter field, when present, is a string.
					node.name = file.data.display as string;
				}
				return node;
			},
		},
	};
}

const sources = Object.fromEntries(
	Object.entries(serverCollections).map(([name, collection]) => [
		name,
		collection.toFumadocsSource({ baseDir: name }),
	]),
);

export const source = loader(sources, {
	baseUrl: DOCS_ROUTE,
	plugins: [pikaIconPlugin(), displayTitlePlugin()],
});

export async function getLLMText(page: (typeof source)["$inferPage"]) {
	const processed = await page.data.getText("processed");
	return `# ${page.data.title} (${page.url})\n\n${processed}`;
}
