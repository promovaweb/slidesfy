/** Exercises the network addresses advertised by serve without depending on this machine. */
import { expect, test } from "bun:test";
import type { NetworkInterfaceInfoIPv4, NetworkInterfaceInfoIPv6 } from "node:os";
import { selectNetworkHosts } from "../src/cli/serve-addresses.ts";

function ipv4(address: string, internal = false): NetworkInterfaceInfoIPv4 {
  return { address, internal, family: "IPv4", netmask: "255.255.255.0", mac: "00:00:00:00:00:00", cidr: `${address}/24` };
}

const ipv6: NetworkInterfaceInfoIPv6 = {
  address: "fe80::1", internal: false, family: "IPv6", netmask: "ffff:ffff:ffff:ffff::",
  mac: "00:00:00:00:00:00", cidr: "fe80::1/64", scopeid: 1,
};

test("selects one external IPv4 per interface and ignores Docker and IPv6", () => {
  const interfaces = {
    lo: [ipv4("127.0.0.1", true)],
    eth0: [ipv6, ipv4("192.168.1.12"), ipv4("192.168.1.13")],
    wlan0: [ipv4("192.168.2.20")],
    ipv6Only: [ipv6],
    empty: [],
    missing: undefined,
    docker0: [ipv4("172.17.0.1")],
    "br-abcd": [ipv4("172.18.0.1")],
    docker_gwbridge: [ipv4("172.19.0.1")],
    veth123: [ipv4("172.20.0.1")],
  };
  expect(selectNetworkHosts(interfaces)).toEqual([
    { label: "eth0", hostname: "192.168.1.12" },
    { label: "wlan0", hostname: "192.168.2.20" },
  ]);
});

test("recognizes Tailscale by interface name or address and prefers MagicDNS", () => {
  expect(selectNetworkHosts({ tailscale0: [ipv4("192.168.3.9")] }, "studio.example.ts.net.")).toEqual([
    { label: "Tailscale", hostname: "studio.example.ts.net" },
  ]);
  expect(selectNetworkHosts({ utun0: [ipv4("192.168.3.9"), ipv4("100.64.0.0")] }, "studio.example.ts.net.")).toEqual([
    { label: "Tailscale", hostname: "studio.example.ts.net" },
  ]);
});

test("uses the interface IPv4 when MagicDNS is unavailable and respects the CIDR limits", () => {
  expect(selectNetworkHosts({
    eth0: [ipv4("100.63.255.255")],
    utun0: [ipv4("100.127.255.255")],
    eth1: [ipv4("100.128.0.0")],
  })).toEqual([
    { label: "eth0", hostname: "100.63.255.255" },
    { label: "Tailscale", hostname: "100.127.255.255" },
    { label: "eth1", hostname: "100.128.0.0" },
  ]);
});
