import { useEffect, useState } from "react";
import { ethers } from "ethers";

import VotingABI from "../contracts/ABI.json";
import { CONTRACT_ADDRESS } from "../contracts/config";

function ProposalCard({ signer }) {
  const [proposals, setProposals] = useState([]);
  const [loading, setLoading] = useState(true);
  const [votingId, setVotingId] = useState(null);

  async function loadProposals() {
    try {
      setLoading(true);

      if (!window.ethereum) return;

      const provider = new ethers.BrowserProvider(
        window.ethereum
      );

      const code = await provider.getCode(
        CONTRACT_ADDRESS
      );

      if (code === "0x") {
        setProposals([]);
        return;
      }

      const contract = new ethers.Contract(
        CONTRACT_ADDRESS,
        VotingABI.abi,
        provider
      );

      const count = Number(
        await contract.ProposalCount()
      );

      const proposalData = [];

      for (let i = 1; i <= count; i++) {
        try {
          const proposal =
            await contract.getProposal(i);

          proposalData.push({
            id: i,
            title:
              proposal.title ||
              proposal[0],
            voteCount: Number(
              proposal.voteCount ||
              proposal[1]
            ),
          });
        } catch {
          continue;
        }
      }

      setProposals(
        proposalData.reverse()
      );
    } catch (error) {
      console.error(
        "Failed to load proposals:",
        error
      );
    } finally {
      setLoading(false);
    }
  }

  async function voteProposal(id) {
    try {
      if (!signer) {
        alert("Connect wallet first");
        return;
      }

      setVotingId(id);

      const contract = new ethers.Contract(
        CONTRACT_ADDRESS,
        VotingABI.abi,
        signer
      );

      const tx =
        await contract.vote(id);

      await tx.wait();

      alert(
        "Vote cast successfully!"
      );

      loadProposals();
    } catch (error) {
      const message =
        error.shortMessage ||
        error.reason ||
        error.message;

      if (
        message?.includes(
          "DuplicateVote"
        )
      ) {
        alert(
          "You have already voted for this proposal."
        );
      } else {
        alert(
          message ||
            "Transaction failed."
        );
      }
    } finally {
      setVotingId(null);
    }
  }

  useEffect(() => {
    loadProposals();
  }, []);

  if (loading) {
    return (
      <div className="mt-10 text-center text-gray-500">
        Loading proposals...
      </div>
    );
  }

  return (
    <div className="max-w-5xl mx-auto mt-12 px-6">
      <div className="flex items-center justify-between mb-8">
        <h2 className="text-3xl font-bold">
          Active Proposals
        </h2>

        <span className="text-gray-500">
          {proposals.length} Proposal
          {proposals.length !== 1
            ? "s"
            : ""}
        </span>
      </div>

      {proposals.length === 0 ? (
        <div className="border border-gray-300 rounded-2xl p-10 bg-white text-center">
          No proposals available.
        </div>
      ) : (
        <div className="grid gap-4">
          {proposals.map(
            (proposal) => (
              <div
                key={proposal.id}
                className="border border-black rounded-2xl p-6 bg-white flex items-center justify-between"
              >
                <div>
                  <p className="text-xs text-gray-400 mb-2">
                    Proposal #
                    {proposal.id}
                  </p>

                  <h3 className="text-xl font-semibold">
                    {proposal.title}
                  </h3>

                  <p className="text-gray-600 mt-2">
                    Votes:{" "}
                    {
                      proposal.voteCount
                    }
                  </p>
                </div>

                <button
                  onClick={() =>
                    voteProposal(
                      proposal.id
                    )
                  }
                  disabled={
                    votingId ===
                    proposal.id
                  }
                  className="px-6 py-3 bg-black text-white rounded-xl hover:bg-gray-800 transition disabled:opacity-50"
                >
                  {votingId ===
                  proposal.id
                    ? "Voting..."
                    : "Vote"}
                </button>
              </div>
            )
          )}
        </div>
      )}
    </div>
  );
}

export default ProposalCard;