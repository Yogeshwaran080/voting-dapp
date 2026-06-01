import { useState } from "react";
import { ethers } from "ethers";

function Navbar({ setSigner }) {

  const [account, setAccount] =
    useState("");

  async function connectWallet() {

    try {

      if (!window.ethereum) {
        alert("Install MetaMask!");
        return;
      }

      const provider =
        new ethers.BrowserProvider(
          window.ethereum
        );

      await provider.send(
        "eth_requestAccounts",
        []
      );

      const signer =
        await provider.getSigner();

      setSigner(signer);

      const address =
        await signer.getAddress();

      setAccount(address);

    } catch (error) {

      console.error(error);

    }
  }

  return (
    <nav className="w-full h-20 flex items-center justify-between px-8 md:px-12 bg-black/70 backdrop-blur-xl border-b border-white/10 sticky top-0 z-50">

      <div className="text-white text-2xl font-bold tracking-wide">
        Voting System
      </div>

      <button
        onClick={connectWallet}
        className="
          px-6 py-3
          text-white
          border border-white/15
          rounded-xl
          bg-white/5
          backdrop-blur-md
          transition-all duration-300
          hover:bg-white/10
          hover:border-white/30
        "
      >
        {
          account
            ? `${account.slice(0, 6)}...${account.slice(-4)}`
            : "Connect Wallet"
        }
      </button>

    </nav>
  );
}

export default Navbar;