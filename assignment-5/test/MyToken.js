import { expect } from "chai";
import { network } from "hardhat";

const { ethers } = await network.create();

describe("MyToken", function () {
  const supply = ethers.parseEther("1000000");
  const amount = ethers.parseEther("100");
  let token, owner, user;

  beforeEach(async function () {
    [owner, user] = await ethers.getSigners();
    token = await ethers.deployContract("MyToken", [supply]);
  });

  it("gives the initial supply to the owner", async function () {
    expect(await token.balanceOf(owner.address)).to.equal(supply);
    expect(await token.totalSupply()).to.equal(supply);
  });

  it("lets the owner mint tokens", async function () {
    await token.mint(user.address, amount);
    expect(await token.balanceOf(user.address)).to.equal(amount);
    expect(await token.totalSupply()).to.equal(supply + amount);
  });

  it("does not let a non-owner mint", async function () {
    await expect(token.connect(user).mint(user.address, amount))
      .to.be.revertedWithCustomError(token, "OwnableUnauthorizedAccount")
      .withArgs(user.address);
  });

  it("transfers tokens between accounts", async function () {
    await token.transfer(user.address, amount);
    expect(await token.balanceOf(user.address)).to.equal(amount);
    expect(await token.balanceOf(owner.address)).to.equal(supply - amount);
  });

  it("transfers tokens with approve and transferFrom", async function () {
    await token.approve(user.address, amount);
    await token.connect(user).transferFrom(owner.address, user.address, amount);
    expect(await token.balanceOf(user.address)).to.equal(amount);
  });

  it("reverts when transferring more than the balance", async function () {
    await expect(token.connect(user).transfer(owner.address, amount))
      .to.be.revertedWithCustomError(token, "ERC20InsufficientBalance")
      .withArgs(user.address, 0n, amount);
  });
});
