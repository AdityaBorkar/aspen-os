import { KeyRoundIcon, MailIcon, PlugIcon, RadioIcon, TerminalIcon } from "lucide-react";

export const UNIT_ICONS: Record<string, typeof TerminalIcon> = {
	comms: MailIcon,
	kvStore: KeyRoundIcon,
	logs: TerminalIcon,
	pubsub: RadioIcon,
	rpc: PlugIcon,
};
