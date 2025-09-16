"use client";
import React from "react";
import useWallet from "@/hooks/useWallet";
import {
  address,
  createTransaction,
  getTransactionCodec,
  LAMPORTS_PER_SOL,
  transactionToBase64,
} from "gill";
import {
  getAddMemoInstruction,
  getTransferSolInstruction,
} from "gill/programs";
import { useSolanaClient } from "@gillsdk/react";

const Page = () => {
  const {
    getWallets,
    connect,
    disconnect,
    account,
    signMessage,
    publicKey,
    signTransaction,
  } = useWallet();

  const { rpc } = useSolanaClient();

  const wallets = getWallets();

  // console.log(account);
  async function createTx() {
    const { value: latestBlockhash } = await rpc.getLatestBlockhash().send();

    const tx = createTransaction({
      version: "legacy",
      feePayer: address(publicKey!),
      instructions: [
        getAddMemoInstruction({
          memo: "gm world!",
        }),
      ],
      latestBlockhash,
      computeUnitLimit: 5000,
      computeUnitPrice: 1000,
    });

    console.log(tx);
    const txCodec = getTransactionCodec();
    const serializedTX = transactionToBase64(tx);
    console.log(serializedTX);

    signTransaction(serializedTX);
  }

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

      {account && (
        <button
          className="p-6 bg-blue-200 rounded-full text-black"
          onClick={createTx}
        >
          Create TX
        </button>
      )}
    </div>
  );
};

export default Page;
