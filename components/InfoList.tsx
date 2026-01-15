"use client";

import {
  useAppKitAccount,
  useAppKitState,
  useAppKitTheme,
  useWalletInfo,
} from "@reown/appkit/react";

export default function InfoList() {
  const kitTheme = useAppKitTheme();
  const state = useAppKitState();
  const { address, caipAddress, isConnected, embeddedWalletInfo } =
    useAppKitAccount();
  const walletInfo = useWalletInfo();

  return (
    <section className="p-5 rounded bg-white text-black space-y-5 w-fit mx-auto">
      <div>
        <h2 className="font-semibold text-xl">useAppKit</h2>
        {!isConnected ? (
          <p className="text-slate-400">Wallet no conectada</p>
        ) : (
          <pre>
            Address: {address}
            <br />
            CAIP Address: {caipAddress}
            <br />
            Connected: true
            <br />
            Account Type: {embeddedWalletInfo?.accountType ?? "-"}
            <br />
            {embeddedWalletInfo?.user?.email && (
              <>
                Email: {embeddedWalletInfo.user.email}
                {"\n"}
              </>
            )}
            {embeddedWalletInfo?.user?.username && (
              <>
                Username: {embeddedWalletInfo.user.username}
                {"\n"}
              </>
            )}
            {embeddedWalletInfo?.authProvider && (
              <>
                Provider: {embeddedWalletInfo.authProvider}
                {"\n"}
              </>
            )}
          </pre>
        )}
      </div>

      <div>
        <h2 className="font-semibold text-xl">State</h2>
        <pre>
          activeChain: {state.activeChain ?? "-"}
          <br />
          loading: {state.loading.toString()}
          <br />
          open: {state.open.toString()}
        </pre>
      </div>

      <div>
        <h2 className="font-semibold text-xl">Theme</h2>
        <pre>Theme: {kitTheme.themeMode}</pre>
      </div>

      {isConnected && walletInfo.walletInfo && (
        <div>
          <h2 className="font-semibold text-xl">WalletInfo</h2>
          <pre>Name: {walletInfo.walletInfo.name}</pre>
        </div>
      )}
    </section>
  );
}
