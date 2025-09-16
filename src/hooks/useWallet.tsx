import {
  getWalletAccountFeature,
  UiWallet,
  UiWalletAccount,
  useWallets,
} from "@wallet-standard/react";
import { useState } from "react";

const useWallet = () => {
  const wallets = useWallets();
  const [account, setAccount] = useState<UiWalletAccount | null>(null);
  const [selectedWallet, setSelectedWallet] = useState<UiWallet | null>(null);

  const publicKey = account?.address;

  async function connect(wallet: UiWallet) {
    setSelectedWallet(wallet);
    const connect = getWalletAccountFeature(wallet, "standard:connect").connect;
    const walletAccounts = await connect();
    setAccount(walletAccounts.accounts[0]);
  }

  function getWallets() {
    return wallets;
  }

  console.log(account);

  async function disconnect() {
    const disconnect = getWalletAccountFeature(
      selectedWallet,
      "standard:disconnect"
    ).disconnect;

    await disconnect();
    setSelectedWallet(null);
    setAccount(null);
  }

  async function signMessage(message: string) {
    if (!account || !selectedWallet) return;
    const signMessageFeature = getWalletAccountFeature(
      selectedWallet,
      "solana:signMessage"
    );
    const { signMessage } = signMessageFeature as {
      version: number;
      signMessage: ({
        account,
        message,
      }: {
        account: UiWalletAccount;
        message: Uint8Array<ArrayBuffer>;
      }) => void;
    };
    const messageEncoded = new TextEncoder().encode(message);

    const result = await signMessage({ account, message: messageEncoded });
    console.log("Signature:", result);
  }

  async function signTransaction(tx: string) {
    if (!account || !selectedWallet) return;
    const signTransactionFeature = getWalletAccountFeature(
      selectedWallet,
      "solana:signTransaction"
    );
    const { signTransaction } = signTransactionFeature as {
      version: number;
      signTransaction: ({
        account,
        message,
        chain,
      }: {
        account: UiWalletAccount;
        message: Uint8Array<ArrayBuffer>;
        chain: string;
      }) => void;
    };
    const messageEncoded = new TextEncoder().encode(tx);
    console.log(messageEncoded);

    // const result = await signTransaction({
    //   account,
    //   message: messageEncoded,
    //   chain: "solana:devnet",
    // });

    // console.log("Signature:", result);
  }

  async function signAndSendTransaction(tx: string) {
    if (!account || !selectedWallet) return;
    const signAndSendTransactionFeature = getWalletAccountFeature(
      selectedWallet,
      "solana:signAndSendTransaction"
    );
    const { signAndSendTransaction } = signAndSendTransactionFeature as {
      version: number;
      signAndSendTransaction: ({
        account,
        message,
        chain,
      }: {
        account: UiWalletAccount;
        message: Uint8Array<ArrayBuffer>;
        chain: string;
      }) => void;
    };

    const result = await signAndSendTransaction({
      account,
      message: "",
      chain: "solana:devnet",
    });
    console.log("Signature:", result);
  }

  return {
    getWallets,
    connect,
    disconnect,
    signMessage,
    account,
    publicKey,
    signTransaction,
    signAndSendTransaction,
  };
};

export default useWallet;
