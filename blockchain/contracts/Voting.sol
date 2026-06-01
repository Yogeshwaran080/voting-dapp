//SPDX-License_Identifier:MIT
pragma solidity ^0.8.20;

contract Voting{

    //Structs 

    struct Proposal{
        string title;
        uint256 voteCount;
        bool exists;
    }

    uint256 public ProposalCount;

    mapping(uint256 => Proposal) public proposals;

    mapping(uint256 => mapping(address => bool)) public hasVoted;

    //Events

    event ProposalCreated(uint256 indexed proposalID , string proposalName);

    event VotingCast(address indexed voter,uint256 indexed proposalID,string proposalName);

    //Errors

    error ProposalNotFound();

    error DuplicateVote();

    error InvalidProporsalName();

    //function for Creatig New Proposal

    function createProposal(string calldata _title) external {

        if(bytes(_title).length == 0) {
            revert InvalidProporsalName();
        }

        unchecked{++ProposalCount;}

        proposals[ProposalCount] = Proposal({
                
                title : _title,
                voteCount : 0,
                exists : true
        });

        emit ProposalCreated(ProposalCount,_title);

    } 

    function vote(uint256 proposalID) external {

        Proposal storage proporsal = proposals[proposalID];

        if(!proporsal.exists){
            
            revert ProposalNotFound();
        }

        if(hasVoted[proposalID][msg.sender]) {

            revert DuplicateVote();

        }

        hasVoted[proposalID][msg.sender] = true;

        unchecked {++proporsal.voteCount;}

        emit VotingCast(msg.sender,proposalID,proporsal.title);

    }

    function getProposal( uint256 _proposalId ) external view 
    returns ( string memory title, uint256 voteCount ) {
        
         Proposal storage proposal = proposals[_proposalId];

         if (!proposal.exists){
            
             revert ProposalNotFound();
             
        } 
              return ( proposal.title, proposal.voteCount);
              
              
        }


}
