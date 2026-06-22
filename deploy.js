const { ethers } = require("hardhat");

async function main() {

    const MyToken =
        await ethers.getContractFactory(
            "MyToken"
        );

    const token =
        await MyToken.deploy();

    await token.waitForDeployment();

    const tokenAddress =
        await token.getAddress();

    console.log(
        "MTK Deployed At:",
        tokenAddress
    );

    const DEX =
        await ethers.getContractFactory(
            "DEX"
        );

    const dex =
        await DEX.deploy(
            tokenAddress
        );

    await dex.waitForDeployment();

    console.log(
        "DEX Deployed At:",
        await dex.getAddress()
    );
}

main().catch((error) => {
    console.error(error);
    process.exitCode = 1;
});