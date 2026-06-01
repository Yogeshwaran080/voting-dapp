import { useState } from "react";

import Navbar from "../components/Navbar";
import CreateProposal from "../components/CreateProposal";
import ProposalCard from "../components/ProposalCard";

function Home() {
  const [signer, setSigner] = useState(null);

  return (
    <>
      <Navbar
        signer={signer}
        setSigner={setSigner}
      />

      <CreateProposal
        signer={signer}
      />

      <ProposalCard
        signer={signer}
      />
    </>
  );
}

export default Home;