"use client";

import { createTransakSession } from "@/app/actions/transak";
import { Transak } from "@transak/ui-js-sdk";
import { useConnection } from "wagmi";

export function TransakWidget() {
  const { address, isConnected } = useConnection();

  async function openTransak() {
    if (!address) return;

    const widgetUrl = await createTransakSession();

    const transak = new Transak({
      widgetUrl,
      themeColor: "#0052ff",
      widgetWidth: "400px",
      widgetHeight: "600px",
    });

    transak.init();

    Transak.on(Transak.EVENTS.TRANSAK_WIDGET_CLOSE, () => {
      transak.close();
    });

    Transak.on(Transak.EVENTS.TRANSAK_ORDER_SUCCESSFUL, () => {
      transak.close();
    });
  }

  return (
    <button
      disabled={!isConnected}
      onClick={openTransak}
      className="bg-white duration-300 hover:bg-[#91D6ED] px-6 py-4 rounded-full text-black w-fit text-base leading-[140%] font-medium cursor-pointer"
    >
      Comprar USDC
    </button>
  );
}
