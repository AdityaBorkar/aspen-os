import {
	DatabaseIcon,
	HardDriveIcon,
	KeyRoundIcon,
	MailIcon,
	PlugIcon,
	RadioIcon,
	ScrollTextIcon,
	ShieldCheckIcon,
	TerminalIcon,
} from "lucide-react";

export const UNIT_ICONS: Record<string, typeof TerminalIcon> = {
	audit: ScrollTextIcon,
	auth: ShieldCheckIcon,
	comms: MailIcon,
	db: DatabaseIcon,
	kvStore: KeyRoundIcon,
	logs: TerminalIcon,
	pubsub: RadioIcon,
	rpc: PlugIcon,
	storage: HardDriveIcon,
};
