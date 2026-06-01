import { useState } from "react";
import { ethers } from "ethers";

import VotingABI from "../contracts/ABI.json";
import { CONTRACT_ADDRESS } from "../contracts/config";

function CreateProposal({ signer }) {
  const [title, setTitle] = useState("");

  async function createProposal() {
    if (!signer) {
      alert("Connect wallet first");
      return;
    }

    try {
      const contract = new ethers.Contract(
        CONTRACT_ADDRESS,
        VotingABI.abi,
        signer
      );

      const tx = await contract.createProposal(title);

      await tx.wait();

      alert("Proposal Created!");

      setTitle("");
    } catch (error) {
      console.error(error);
    }
  }

  return (
  <div className="max-w-4xl mx-auto mt-12 px-6">

    <h2 className="text-3xl font-bold text-black mb-6">
      Create Proposal
    </h2>

    <div className="flex gap-4">

      <input
        type="text"
        value={title}
        placeholder="Enter proposal title..."
        onChange={(e) => setTitle(e.target.value)}
        className="
          flex-1
          px-5
          py-4
          border-2
          border-black
          rounded-xl
          text-black
          placeholder:text-gray-500
          outline-none
          focus:ring-2
          focus:ring-black
        "
      />

      <button
        onClick={createProposal}
        className="
          px-8
          py-4
          bg-black
          text-white
          rounded-xl
          font-semibold
          hover:bg-neutral-800
          transition-all
        "
      >
        Create
      </button>

    </div>

  </div>
);
}

export default CreateProposal;