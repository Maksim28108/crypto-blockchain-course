import { network } from "hardhat";

const { ethers } = await network.create();

const [deployer] = await ethers.getSigners();
console.log("Deploying contract with account:", deployer.address);

const myToken = await ethers.deployContract("MyToken", [
  ethers.parseEther("1000000"),
]);
await myToken.waitForDeployment();

console.log("MyToken deployed to:", myToken.target);
