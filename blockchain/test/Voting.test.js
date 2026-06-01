const {expect} = require("chai");
const {ethers} = require("hardhat");

describe("Voting Contract" , function() {
    let voting;
    let owner;
    let voter1;
    let voter2;

    beforeEach(async function(){
        
        [owner, voter1 , voter2] = await ethers.getSigners();

        const Voting = await ethers.getContractFactory("Voting");

        voting = await Voting.deploy();

        await voting.waitForDeployment();
    });

    describe("Deployment" , function(){

        it("Should Deployed perfectly without Zero Address" , async function() {
            
            expect(await voting.getAddress()).to.not.equal(ethers.ZeroAddress);
        });
    });

    describe("Proposal Creation" , function(){

        it("should create the proporsal", async function(){

            await voting.createProposal("Blocnexus");

            const proposal = await voting.getProposal(1);

            expect(proposal.title).to.equal("Blocnexus");

            expect(proposal.voteCount).to.equal(0);
        });

        it("Should increment the proposalcount", async function(){

            await voting.createProposal("Blocnexus 1");

            await voting.createProposal("Blocnexus 2");

            expect(await voting.ProposalCount()).to.equal(2n);
        });

        it("Should emit the Proposal Created Event" , async function(){

            const proposal = await voting.createProposal("FirstProposal");

            await expect(proposal).to.emit(voting,"ProposalCreated").withArgs(1,"FirstProposal");
                
        });

    
        it("Should revert when empty Proporsal Name is Given", async function(){

            await expect(voting.createProposal("")).to.be.revertedWithCustomError(voting,"InvalidProporsalName");
            
        });

    });

     describe("Voting", function () {

        beforeEach(async function () {

            await voting.createProposal("Web3 Future");

        });

        it("Should allow a user to vote", async function () {

            await voting.connect(voter1).vote(1);

            const proposal =await voting.getProposal(1);

            expect(proposal.voteCount).to.equal(1);
        });

        it("Should emit VotingCast event", async function () {

            await expect(voting.connect(voter1).vote(1)).to.emit(voting,"VotingCast").withArgs(voter1.address,1,"Web3 Future");
        });

        it("Should prevent duplicate voting", async function () {

            await voting.connect(voter1).vote(1);

            await expect(voting.connect(voter1).vote(1)).to.be.revertedWithCustomError(voting,"DuplicateVote");

        });

        it("Should allow multiple users to vote", async function () {

            await voting.connect(voter1).vote(1);

            await voting.connect(voter2).vote(1);

            const proposal =await voting.getProposal(1);

            expect(proposal.voteCount).to.equal(2);
        
        });

        it("Should revert when voting for a non-existent proposal", async function () {

            await expect(voting.connect(voter1).vote(999)).to.be.revertedWithCustomError(voting,"ProposalNotFound");
    
        });

    });
});