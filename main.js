async function connectWallet() {
    if (typeof window.ethereum !== "undefined") {
      const accounts = await window.ethereum.request({
        method: "eth_requestAccounts",
      });
      console.log("Connected account:", accounts[0]);
  
      // Add HeLa testnet if not present
      try {
        await window.ethereum.request({
          method: "wallet_addEthereumChain",
          params: [
            {
              chainId: "0x66eeb", // replace with HeLa testnet chainId in hex
              chainName: "HeLa Testnet",
              nativeCurrency: {
                name: "HELA",
                symbol: "tHELA",
                decimals: 18,
              },
              rpcUrls: ["https://testnet-rpc.helachain.com"], // replace with real
              blockExplorerUrls: ["https://testnet-explorer.helachain.com"],
            },
          ],
        });
      } catch (error) {
        console.error("Error adding chain:", error);
      }
    } else {
      alert("Please install MetaMask or a wallet that supports Farcaster Mini Apps");
    }
  }
  
  document.getElementById("connectBtn").onclick = connectWallet;
  