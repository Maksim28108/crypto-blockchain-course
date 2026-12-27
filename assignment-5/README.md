# Assignment 5: ERC20 Development

ERC20 token MyToken (MTK) built with Hardhat 3 and OpenZeppelin 5.

- Contract: `contracts/MyToken.sol`
- Deployment script: `scripts/deploy.js`
- Tests: `test/MyToken.js`

## Deployed contract (Sepolia)

https://sepolia.etherscan.io/address/0xe24271fDE3f15b078dA62ed4DC4a46e68C3D2602

![Etherscan](etherscan.png)

## Run

```
npm install
npx hardhat build
npx hardhat test test/MyToken.js
npx hardhat run scripts/deploy.js
```