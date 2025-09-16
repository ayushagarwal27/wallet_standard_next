"use client";
import React from "react";
import useWallet from "@/hooks/useWallet";

const Page = () => {
  const { getWallets, connect, disconnect, account, signMessage } = useWallet();

  const wallets = getWallets();

  console.log(account);

  return (
    <div className="flex w-screen h-screen justify-center items-center ">
      <div className="flex-row gap-4">
        {!account &&
          wallets.map((wallet) => (
            <button
              className="p-6 bg-blue-600 rounded-full mx-6 text-white"
              onClick={() => {
                connect(wallet);
              }}
            >
              Connect with {wallet.name}
            </button>
          ))}
      </div>

      {account && (
        <button
          className="p-6 bg-black text-white"
          onClick={() => signMessage("HI")}
        >
          Sign Message
        </button>
      )}
      {account && (
        <button
          className="p-6 bg-black text-white"
          onClick={() => disconnect()}
        >
          Disconnect
        </button>
      )}
    </div>
  );
};

export default Page;
