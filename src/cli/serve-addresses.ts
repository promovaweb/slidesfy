/** Selects hosts to advertise when the presentation server starts. */
import type { networkInterfaces } from "node:os";

function isTailscaleAddress(address: string): boolean {
  const [first, second] = address.split(".");
  return first === "100" && Number(second) >= 64 && Number(second) <= 127;
}

/** Picks one external IPv4 host per interface, preferring MagicDNS for Tailscale. */
export function selectNetworkHosts(interfaces: ReturnType<typeof networkInterfaces>, magicDns?: string) {
  const hosts: { label: string; hostname: string }[] = [];
  const dnsName = magicDns?.trim().replace(/\.$/, "");

  for (const [name, addresses] of Object.entries(interfaces)) {
    if (/^(?:docker0$|docker_gwbridge$|br-|veth)/.test(name)) continue;
    const ipv4 = addresses?.filter(({ family, internal }) => family === "IPv4" && !internal);
    const tailscale = ipv4?.find(({ address }) => isTailscaleAddress(address));
    const entry = tailscale ?? ipv4?.[0];
    if (!entry) continue;

    const isTailscale = name === "tailscale0" || tailscale !== undefined;
    hosts.push({
      label: isTailscale ? "Tailscale" : name,
      hostname: isTailscale && dnsName ? dnsName : entry.address,
    });
  }

  return hosts;
}

/** Reads the optional MagicDNS name without holding up startup if Tailscale is unavailable. */
export function readMagicDns(): string | undefined {
  const tailscale = Bun.which("tailscale");
  if (!tailscale) return undefined;

  try {
    const result = Bun.spawnSync([tailscale, "status", "--json"], { stderr: "ignore", timeout: 1000 });
    if (!result.success) return undefined;
    const status = JSON.parse(result.stdout.toString()) as { Self?: { DNSName?: unknown } } | null;
    const name = status?.Self?.DNSName;
    if (typeof name === "string" && /^[a-z0-9-]+(?:\.[a-z0-9-]+)*\.?$/i.test(name)) return name;
  } catch {
    // The interface address remains usable if the CLI fails or returns invalid JSON.
  }
  return undefined;
}
