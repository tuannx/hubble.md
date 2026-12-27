import { join } from "node:path";
import { Arch } from "electron-builder";
import { binaryName, buildDesktop } from "../../../sync/npm/native.mjs";

// Electron Builder can target a different architecture from the Vite build.
export default function packSync({ electronPlatformName, arch, appOutDir }) {
	if (electronPlatformName === "linux") {
		buildDesktop(
			join(appOutDir, "resources/native/hubble-sync"),
			true,
			"linux",
			Arch[arch],
		);
		return;
	}
	if (electronPlatformName === "win32" && Arch[arch] === "x64") {
		buildDesktop(
			join(appOutDir, "resources/native", binaryName("win32")),
			true,
			"win32",
			"x64",
		);
	}
}
