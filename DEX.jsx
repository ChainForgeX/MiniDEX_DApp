import {useState, useEffect} from "react";
import {ethers} from "ethers";
import {DEXABI} from "./abi/DEXABI";
import {TokenABI} from "./abi/TokenABI";

function DEX(){
    const [tokenAmount, setTokenAmount] = useState("");
    const [ethAmount, setEthAmount] = useState("");
    const [tokenReserve, setTokenReserve] = useState("");
    const [ethReserve, setEthReserve] = useState("");
    const [swapEthAmount, setSwapEthAmount] = useState("");
    const [swapTokenAmount, setSwapTokenAmount] = useState("");

    const tokenAddress = "0x5FbDB2315678afecb367f032d93F642f64180aa3";
    const dexAddress = "0xe7f1725E7734CE288F8367e1Bb143E90bb3F0512";

    const loadReserves = async() =>{
        const provider = new ethers.BrowserProvider(window.ethereum);

        const dex = new ethers.Contract(
            dexAddress,
            DEXABI,
            provider
        );

        const tokenReserve = await dex.tokenReserve();
        const ethReserve = await dex.ethReserve();

        setTokenReserve(tokenReserve.toString());
        setEthReserve(ethers.formatEther(ethReserve));
    };

    const addLiquidity = async() =>{
        const provider = new ethers.BrowserProvider(window.ethereum);
        const signer = await provider.getSigner();

        const token = new ethers.Contract(
            tokenAddress,
            TokenABI,
            signer
        );

        const dex = new ethers.Contract(
            dexAddress,
            DEXABI,
            signer
        );

        const approveTx = await token.approve(dexAddress, tokenAmount);
        await approveTx.wait();

        const liquidityTx = await dex.addLiquidity(tokenAmount, {value : ethers.parseEther(ethAmount)});
        await liquidityTx.wait();

        await loadReserves();
        alert("Liquidity Added");
    };

    const swapETHForTokens = async() =>{
        const provider = new ethers.BrowserProvider(window.ethereum);
        const signer = await provider.getSigner();

        const dex = new ethers.Contract(
            dexAddress,
            DEXABI,
            signer
        );

        const tx = await dex.swapETHForTokens({value : ethers.parseEther(swapEthAmount)});
        await tx.wait();

        await loadReserves();
        alert("Swap Successful");
    };

    const swapTokensForETH = async() =>{
        const provider = new ethers.BrowserProvider(window.ethereum);
        const signer = await provider.getSigner();

        const token = new ethers.Contract(
            tokenAddress,
            TokenABI,
            signer
        );

        const dex = new ethers.Contract(
            dexAddress,
            DEXABI,
            signer
        );

        const approveTx = await token.approve(dexAddress, swapTokenAmount);
        await approveTx.wait();

        const swapTx = await dex.swapTokensForETH(swapTokenAmount);
        await swapTx.wait();

        await loadReserves();
        alert("Swap Successful");
    };

    useEffect(()=>{
        loadReserves();
    },[]);

    return(
        <div>
            <h2> Mini DEX </h2>
            
            <h2>Pool Reserves</h2>

            <p> MTK Reserves : {" "} {tokenReserve} </p>

            <p> ETH Reserves : {" "} {ethReserve} </p>

            <hr />

            <h2> Add Liquidity </h2>
            <input
            type = "number"
            placeholder = "Token Amount"
            value = {tokenAmount}
            onChange = {(e) => setTokenAmount(e.target.value)}
            />

            <input
            type = "text"
            placeholder = "ETH Amount"
            value = {ethAmount}
            onChange = {(e) => setEthAmount(e.target.value)}
            />

            <button onClick = {addLiquidity}>Add Liquidity</button>

            <hr />

            <h2> Swap ETH - MTK </h2>

            <input
            type = "text"
            placeholder = "ETH Amount"
            value = {swapEthAmount}
            onChange = {(e) => setSwapEthAmount(e.target.value)}
            />

            <button onClick = {swapETHForTokens}>Swap ETH - MTK</button>

            <hr />

            <h2> Swap MTK - ETH </h2>

            <input
            type = "text"
            placeholder = "Token Amount"
            value = {swapTokenAmount}
            onChange = {(e) => setSwapTokenAmount(e.target.value)}
            />

            <button onClick = {swapTokensForETH}>Swap MTK - ETH</button>
        </div>
    );
}

export default DEX;