<div align="center">

# ⚡ Mini DEX

**A decentralized exchange for swapping ETH and ERC20 tokens directly through smart contracts**

![Solidity](https://img.shields.io/badge/Solidity-e6e6e6?style=flat&logo=solidity&logoColor=black)
![React](https://img.shields.io/badge/React-20232A?style=flat&logo=react&logoColor=61DAFB)
![Hardhat](https://img.shields.io/badge/Hardhat-FFF100?style=flat&logo=ethereum&logoColor=black)
![Ethers.js](https://img.shields.io/badge/Ethers.js-2535a0?style=flat)
![ERC20](https://img.shields.io/badge/ERC20-Standard-blue?style=flat)
![License](https://img.shields.io/badge/License-MIT-green)

</div>

---

## 📑 Table of Contents

- [Overview](#-overview)
- [Features](#-features)
- [Tech Stack](#-tech-stack)
- [Architecture](#-architecture)
- [Smart Contract Functions](#-smart-contract-functions)
- [Getting Started](#-getting-started)
- [Learning Outcomes](#-learning-outcomes)
- [Future Improvements](#-future-improvements)
- [Author](#-author)

---

## 📖 Overview

**Mini DEX** is a decentralized exchange (DEX) built using **Solidity** and **React** that allows users to swap ETH and ERC20 tokens directly through smart contracts — without relying on centralized intermediaries.

The project demonstrates the core principles behind decentralized trading platforms and token exchange mechanisms used in protocols like Uniswap and SushiSwap.

---

## ✨ Features

| Feature | Description |
|---|---|
| 💰 Buy Tokens Using ETH | Swap ETH for ERC20 tokens at a contract-defined rate |
| 💱 Sell Tokens For ETH | Swap ERC20 tokens back for ETH |
| 👛 Wallet Integration | Connect via MetaMask or any injected wallet |
| 🔗 Smart Contract-Based Swaps | All trades executed trustlessly on-chain |
| ⚡ Real-Time Balance Updates | Live token and ETH balances pulled from the contract |
| 🌐 Decentralized Trading Experience | No order books, no custodians, no middlemen |

---

## 🛠 Tech Stack

| Layer | Technologies |
|---|---|
| **Frontend** | React, JavaScript, Ethers.js |
| **Blockchain** | Solidity, Hardhat, Ethereum, ERC20 Standard |

---

## 🏗 Architecture

```mermaid
flowchart TD
    A[👤 User] --> B[⚛️ React Frontend]
    B --> C[🔌 Ethers.js]
    C --> D[📜 Mini DEX Contract]
    D --> E[🪙 ERC20 Token Contract]
    D --> F[⛓️ Ethereum Network]
    E --> F
```

---

## 📜 Smart Contract Functions

| Function | Type | Description |
|---|---|---|
| `buyTokens()` | Write | Accepts ETH and transfers ERC20 tokens to the buyer |
| `sellTokens()` | Write | Accepts ERC20 tokens and returns ETH to the seller |

```solidity
function buyTokens() public payable {
    uint256 tokenAmount = msg.value * rate;
    require(token.balanceOf(address(this)) >= tokenAmount, "Insufficient liquidity");
    token.transfer(msg.sender, tokenAmount);
}

function sellTokens(uint256 _amount) public {
    require(token.balanceOf(msg.sender) >= _amount, "Insufficient tokens");
    uint256 ethAmount = _amount / rate;
    token.transferFrom(msg.sender, address(this), _amount);
    payable(msg.sender).transfer(ethAmount);
}
```

---

## 🚀 Getting Started

### Prerequisites
- Node.js (v16+)
- MetaMask browser extension
- Hardhat

### Installation

```bash
# Clone the repository
git clone https://github.com/Jeevan9898/mini-dex.git
cd mini-dex

# Install dependencies
npm install

# Compile the smart contracts
npx hardhat compile

# Start a local blockchain
npx hardhat node

# Deploy the contracts
npx hardhat run scripts/deploy.js --network localhost

# Start the frontend
cd frontend
npm install
npm start
```

---

## 🎓 Learning Outcomes

- Decentralized Exchange Architecture
- Token Swap Logic
- ETH and ERC20 Interactions
- Smart Contract Development
- Web3 Frontend Integration

---

## 🔮 Future Improvements

- [ ] Liquidity Pools
- [ ] Automated Market Maker (AMM)
- [ ] Price Oracle Integration
- [ ] Multi-Token Support

---

## 👤 Author

**Jeevan Yadav**

[![Portfolio](https://img.shields.io/badge/Portfolio-000?style=flat&logo=vercel&logoColor=white)](https://jeevan-yadav.vercel.app/)
[![GitHub](https://img.shields.io/badge/GitHub-Jeevan9898-181717?style=flat&logo=github)](https://github.com/Jeevan9898)
