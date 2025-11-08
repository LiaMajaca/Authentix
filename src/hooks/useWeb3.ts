import { useState, useEffect } from 'react';
import { ethers } from 'ethers';

interface Web3State {
  provider: ethers.BrowserProvider | null;
  signer: ethers.Signer | null;
  address: string | null;
  chainId: number | null;
  isConnected: boolean;
  error: string | null;
}

const initialState: Web3State = {
  provider: null,
  signer: null,
  address: null,
  chainId: null,
  isConnected: false,
  error: null,
};

export const useWeb3 = () => {
  const [web3State, setWeb3State] = useState<Web3State>(initialState);

  useEffect(() => {
    if (window.ethereum) {
      const provider = new ethers.BrowserProvider(window.ethereum);

      const connectWallet = async () => {
        try {
          const accounts = await provider.send("eth_requestAccounts", []);
          const signer = await provider.getSigner();
          const network = await provider.getNetwork();

          setWeb3State({
            provider,
            signer,
            address: accounts[0],
            chainId: Number(network.chainId),
            isConnected: true,
            error: null,
          });
        } catch (err: any) {
          setWeb3State((prevState) => ({ ...prevState, error: err.message, isConnected: false }));
        }
      };

      // Check if already connected
      provider.listAccounts().then((accounts) => {
        if (accounts.length > 0) {
          connectWallet();
        }
      });

      window.ethereum.on('accountsChanged', (accounts: string[]) => {
        if (accounts.length > 0) {
          connectWallet();
        } else {
          setWeb3State(initialState);
        }
      });

      window.ethereum.on('chainChanged', () => {
        connectWallet();
      });

      window.ethereum.on('disconnect', () => {
        setWeb3State(initialState);
      });

    } else {
      setWeb3State((prevState) => ({ ...prevState, error: 'MetaMask is not installed.', isConnected: false }));
    }
  }, []);

  const connect = async () => {
    if (window.ethereum) {
      const provider = new ethers.BrowserProvider(window.ethereum);
      try {
        const accounts = await provider.send("eth_requestAccounts", []);
        const signer = await provider.getSigner();
        const network = await provider.getNetwork();

        setWeb3State({
          provider,
          signer,
          address: accounts[0],
          chainId: Number(network.chainId),
          isConnected: true,
          error: null,
        });
      } catch (err: any) {
        setWeb3State((prevState) => ({ ...prevState, error: err.message, isConnected: false }));
      }
    } else {
      setWeb3State((prevState) => ({ ...prevState, error: 'MetaMask is not installed.', isConnected: false }));
    }
  };

  return { ...web3State, connect };
};