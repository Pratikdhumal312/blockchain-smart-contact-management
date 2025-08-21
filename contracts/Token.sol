// SPDX-License-Identifier: MIT
pragma solidity ^0.8.0;

// Importing the Ownable contract from OpenZeppelin to manage ownership
import "@openzeppelin/contracts/access/Ownable.sol";

// The Token contract is a simple ERC20 token implementation
contract Token is Ownable {
    // Mapping from user addresses to their token balances
    mapping(address => uint256) private balances;

    // Total supply of the token
    uint256 private totalSupply;

    // Event emitted when tokens are transferred
    event Transfer(address indexed from, address indexed to, uint256 value);

    // Event emitted when new tokens are minted
    event Mint(address indexed to, uint256 value);

    // Function to get the balance of a specific address
    function balanceOf(address account) public view returns (uint256) {
        return balances[account];
    }

    // Function to mint new tokens, restricted to the contract owner
    function mint(address to, uint256 amount) public onlyOwner {
        require(to != address(0), "Cannot mint to the zero address");
        totalSupply += amount; // Increase the total supply
        balances[to] += amount; // Increase the balance of the recipient
        emit Mint(to, amount); // Emit the mint event
    }

    // Function to transfer tokens from the caller to another address
    function transfer(address to, uint256 amount) public returns (bool) {
        require(to != address(0), "Cannot transfer to the zero address");
        require(balances[msg.sender] >= amount, "Insufficient balance");

        balances[msg.sender] -= amount; // Decrease the sender's balance
        balances[to] += amount; // Increase the recipient's balance
        emit Transfer(msg.sender, to, amount); // Emit the transfer event
        return true; // Indicate that the transfer was successful
    }

    // Function to get the total supply of the token
    function getTotalSupply() public view returns (uint256) {
        return totalSupply;
    }
}