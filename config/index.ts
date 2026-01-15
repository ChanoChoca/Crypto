import { WagmiAdapter } from "@reown/appkit-adapter-wagmi";
import { AppKitNetwork, arbitrum, mainnet } from "@reown/appkit/networks";

export const projectId = process.env.NEXT_PUBLIC_PROJECT_ID || "abc";

if (!projectId) throw new Error("Project ID is not defined");

export const networks = [mainnet, arbitrum] as [
  AppKitNetwork,
  ...AppKitNetwork[]
];

export const wagmiAdapter = new WagmiAdapter({
  ssr: true,
  projectId,
  networks,
});

export const config = wagmiAdapter.wagmiConfig;
