//SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

import "./MyToken.sol";

contract DEX{
    MyToken public token;

    uint256 public tokenReserve;
    uint256 public ethReserve;
    address public liquidityProvider;

    constructor(address _tokenAddress){
        token = MyToken(_tokenAddress);
    }

    function addLiquidity(uint256 tokenAmount) public payable{

        require(tokenAmount > 0, "Invalid Token Amount");
        require(msg.value > 0, "Invalid ETH Amount");
        require(liquidityProvider == address(0), "Liquidity Address Already");

        token.transferFrom(msg.sender, address(this), tokenAmount);

        tokenReserve+= tokenAmount;
        ethReserve+= msg.value;

        liquidityProvider = msg.sender;
    }

    function swapETHForTokens() public payable{

        require(msg.value > 0, "Send ETH");
        require(tokenReserve > 0 && ethReserve > 0, "No Liquidity");

        uint256 tokenOut = (msg.value * tokenReserve) / ethReserve;

        token.transfer(msg.sender, tokenOut);

        ethReserve += msg.value;
        tokenReserve -= tokenOut;
    }

    function swapTokensForETH(uint256 tokenAmount) public payable{

        require(tokenAmount > 0, "Invalid Amount");
        require(tokenReserve > 0 && ethReserve > 0, "No Liquidity");

        token.transferFrom(msg.sender, address(this), tokenAmount);

        uint256 ethOut = (tokenAmount * ethReserve) / tokenReserve;

        payable(msg.sender).transfer(ethOut);

        tokenReserve += tokenAmount;
        ethReserve -= ethOut;
    }

    function removeLiquidity() public{
        require(msg.sender == liquidityProvider, "Not Liquidity Provider");

        uint256 tokenAmount = tokenReserve;
        uint256 ethAmount = ethReserve;

        token.transfer(msg.sender, tokenAmount);
        payable(msg.sender).transfer(ethAmount);

        tokenReserve = 0;
        ethReserve = 0;
    }
}