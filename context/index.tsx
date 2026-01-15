"use client";

import { wagmiAdapter, projectId, networks } from "@/config";
import { createAppKit } from "@reown/appkit/react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Config, cookieToInitialState, WagmiProvider } from "wagmi";

const queryClient = new QueryClient();

const metadata = {
  name: "Flash Page",
  description: "Compra criptomonedas con wallet conectada",
  url: process.env.NEXT_PUBLIC_APP_URL!,
  icons: ["https://avatars.githubusercontent.com/u/109362877?v=4"],
};

export const modal = createAppKit({
  adapters: [wagmiAdapter],
  projectId,
  networks,
  metadata,
  themeMode: "light",
  features: {
    analytics: true,
  },
  themeVariables: {
    "--w3m-accent": "#000000",
  },
});

export default function ContextProvider({
  children,
  cookies,
}: {
  children: React.ReactNode;
  cookies: string | null;
}) {
  const initialState = cookieToInitialState(
    wagmiAdapter.wagmiConfig as Config,
    cookies
  );

  return (
    <WagmiProvider
      config={wagmiAdapter.wagmiConfig as Config}
      initialState={initialState}
    >
      <QueryClientProvider client={queryClient}>{children}</QueryClientProvider>
    </WagmiProvider>
  );
}
