# Solidity Token Project

## Overview
This project implements a simple ERC20 token using Solidity. The token contract includes functionalities for minting new tokens (restricted to the owner) and transferring tokens between users. 

## Project Structure
```
solidity-token-project
├── contracts
│   └── Token.sol         # Solidity smart contract for the token
├── scripts
│   └── deploy.js         # Deployment script for the smart contract
├── test
│   └── Token.test.js     # Test cases for the Token smart contract
├── package.json           # npm configuration file
├── hardhat.config.js      # Hardhat configuration file
└── README.md              # Project documentation
```

## Getting Started

### Prerequisites
- Node.js (version 12 or higher)
- npm (Node package manager)

### Installation
1. Clone the repository:
   ```
   git clone <repository-url>
   cd solidity-token-project
   ```

2. Install the dependencies:
   ```
   npm install
   ```

### Running the Project
- To deploy the contract, run:
  ```
  npx hardhat run scripts/deploy.js
  ```

- To run the tests, execute:
  ```
  npx hardhat test
  ```

## Importance of Decentralization
Decentralization is crucial for modern platforms as it enhances security and trust by distributing control among multiple participants rather than relying on a single entity. This reduces the risk of censorship and manipulation, allowing for greater transparency and accountability. Additionally, decentralization fosters innovation by enabling a diverse range of contributors to participate in the ecosystem, leading to more robust and resilient applications.