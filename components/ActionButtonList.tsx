"use client";

import { networks } from "@/config";
import {
  useAppKit,
  useAppKitNetwork,
  useDisconnect,
} from "@reown/appkit/react";

export default function ActionButtonlist() {
  const { disconnect } = useDisconnect();
  const { open } = useAppKit();
  const { switchNetwork } = useAppKitNetwork();

  return (
    <div className="flex gap-3">
      <button
        className="bg-white duration-300 hover:bg-[#91D6ED] px-6 py-4 rounded-full text-black w-fit text-base leading-[140%] font-medium cursor-pointer"
        onClick={() => open()}
      >
        Open
      </button>

      <button
        className="bg-white duration-300 hover:bg-[#91D6ED] px-6 py-4 rounded-full text-black w-fit text-base leading-[140%] font-medium cursor-pointer"
        onClick={() => disconnect()}
      >
        Disconnect
      </button>

      <button
        className="bg-white duration-300 hover:bg-[#91D6ED] px-6 py-4 rounded-full text-black w-fit text-base leading-[140%] font-medium cursor-pointer"
        onClick={() => switchNetwork(networks[1])}
      >
        Switch
      </button>
    </div>
  );
}
