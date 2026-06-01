const { ethers } = require("hardhat");
async function main() {
        const Voting = await ethers.getContractFactory("Voting");

        const voting = await Voting.deploy();

        await voting.waitForDeployment();

        console.log("Deployed Address is:",await voting.getAddress());
}

main().catch((error) => {
    console.log(error);
    process.exitCode = 1;
});