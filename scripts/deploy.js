const hre = require("hardhat");

async function main() {
    // Deploy the Token contract
    const Token = await hre.ethers.getContractFactory("Token");
    const token = await Token.deploy();

    // Wait for the contract to be deployed
    await token.deployed();

    console.log("Token deployed to:", token.address);
}

// Execute the deployment script
main()
    .then(() => process.exit(0))
    .catch((error) => {
        console.error(error);
        process.exit(1);
    });