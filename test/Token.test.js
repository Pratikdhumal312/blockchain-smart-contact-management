// Import necessary libraries for testing
const { expect } = require("chai");
const { ethers } = require("hardhat");

describe("Token Contract", function () {
    let Token;
    let token;
    let owner;
    let addr1;
    let addr2;

    // Deploy the contract before each test
    beforeEach(async function () {
        Token = await ethers.getContractFactory("Token");
        [owner, addr1, addr2] = await ethers.getSigners();
        token = await Token.deploy();
        await token.deployed();
    });

    // Test the mint function
    describe("Minting Tokens", function () {
        it("Should mint tokens only for the owner", async function () {
            await token.mint(addr1.address, 100);
            const balance = await token.balanceOf(addr1.address);
            expect(balance).to.equal(100);
        });

        it("Should not allow non-owner to mint tokens", async function () {
            await expect(token.connect(addr1).mint(addr1.address, 100)).to.be.revertedWith("Ownable: caller is not the owner");
        });
    });

    // Test the transfer function
    describe("Transferring Tokens", function () {
        beforeEach(async function () {
            await token.mint(owner.address, 100);
        });

        it("Should transfer tokens between users", async function () {
            await token.transfer(addr1.address, 50);
            const addr1Balance = await token.balanceOf(addr1.address);
            const ownerBalance = await token.balanceOf(owner.address);
            expect(addr1Balance).to.equal(50);
            expect(ownerBalance).to.equal(50);
        });

        it("Should fail if sender does not have enough tokens", async function () {
            await expect(token.connect(addr1).transfer(addr2.address, 1)).to.be.revertedWith("ERC20: transfer amount exceeds balance");
        });
    });
});