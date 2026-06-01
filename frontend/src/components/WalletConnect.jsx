import { useState } from "react";
import {ethers} from "ethers";

function WalletConnect ({setSigner}) {

    const[account , setAccount] = useState("");

    async function connectWallet() {

        if(!window.ethereum){
            alert("Install Metamask!!");
            return;
        }

        const provider = new ethers.BrowserProvider(window.ethereum);

        await provider.send("eth_requestAccounts",[]);

        const signer =await provider.getSigner();

        setSigner(signer);

        setAccount(await signer.getAddress());
    }

    return (

        <div>
            <button onClick={connectWallet}>
                Connect Wallet 
            </button>
            <p>{account}</p>
        </div>

    );
}

export default WalletConnect;