import { useState } from "react";
import { ethers } from "ethers";

import bg from "./assets/bg.png";
import token from "./assets/token.png";

function App() {

  const [wallet, setWallet] =
    useState("");

  const [balance, setBalance] =
    useState("0");

  const [banhmiBalance, setBanhmiBalance] =
    useState("0");

  const [amount, setAmount] =
    useState("");

  // TOKEN ADDRESS

  const BANHMI_ADDRESS =
    "0x8cb7698765240252f16e9d77428f966041dCaFa5";

  // ROUTER ADDRESS

  const ROUTER_ADDRESS =
    "0x35E91A87C550e1eE468A9F2d3fe585717DC9Ac1e";

  // TOKEN ABI

  const TOKEN_ABI = [

    "function balanceOf(address owner) view returns (uint256)",

    "function approve(address spender, uint256 amount) public returns (bool)"

  ];

  // ROUTER ABI

  const ROUTER_ABI = [

    "function swap(uint amountIn) public"

  ];

  // CONNECT WALLET

  async function connectWallet() {

    if (!window.ethereum) {

      alert("Please install MetaMask");

      return;

    }

    try {

      // AUTO SWITCH OPN CHAIN

      await window.ethereum.request({

        method: "wallet_addEthereumChain",

        params: [

          {

            chainId: "0x3D8",

            chainName: "OPN Chain",

            nativeCurrency: {

              name: "OPN",

              symbol: "OPN",

              decimals: 18,

            },

            rpcUrls: [

              "https://testnet-rpc2.iopn.tech/"

            ],

            blockExplorerUrls: [

              "https://testnet.iopn.tech"

            ],

          },

        ],

      });

      const provider =
        new ethers.BrowserProvider(
          window.ethereum
        );

      const accounts =
        await provider.send(
          "eth_requestAccounts",
          []
        );

      const account =
        accounts[0];

      setWallet(account);

      // OPN BALANCE

      const balanceWei =
        await provider.getBalance(
          account
        );

      const balanceFormatted =
        ethers.formatEther(
          balanceWei
        );

      setBalance(
        Number(
          balanceFormatted
        ).toFixed(4)
      );

      // BANHMI BALANCE

      const tokenContract =
        new ethers.Contract(
          BANHMI_ADDRESS,
          TOKEN_ABI,
          provider
        );

      const tokenBalance =
        await tokenContract.balanceOf(
          account
        );

      const formattedToken =
        ethers.formatEther(
          tokenBalance
        );

      setBanhmiBalance(
        Number(
          formattedToken
        ).toFixed(2)
      );

    } catch (error) {

      console.log(error);

    }
  }

  // APPROVE TOKEN

  async function approveToken() {

    try {

      if (!amount || amount <= 0) {

        alert("Enter amount");

        return;

      }

      const provider =
        new ethers.BrowserProvider(
          window.ethereum
        );

      const signer =
        await provider.getSigner();

      const tokenContract =
        new ethers.Contract(
          BANHMI_ADDRESS,
          [
            "function approve(address spender, uint256 amount) public returns (bool)"
          ],
          signer
        );

      const tx =
        await tokenContract.approve(
          ROUTER_ADDRESS,
          ethers.parseUnits(
            amount,
            18
          )
        );

      alert(
        "Confirm transaction in MetaMask"
      );

      await tx.wait();

      alert(
        "Approve Success"
      );

    } catch (error) {

      console.log(error);

      alert(
        "Approve Failed"
      );

    }
  }

  // SWAP TOKEN

  async function swapToken() {

    try {

      if (!amount || amount <= 0) {

        alert("Enter amount");

        return;

      }

      const provider =
        new ethers.BrowserProvider(
          window.ethereum
        );

      const signer =
        await provider.getSigner();

      const routerContract =
        new ethers.Contract(
          ROUTER_ADDRESS,
          ROUTER_ABI,
          signer
        );

      const tx =
        await routerContract.swap(
          ethers.parseEther(amount)
        );

      alert(
        "Confirm swap in MetaMask"
      );

      await tx.wait();

      alert(
        "Swap Success"
      );

    } catch (error) {

      console.log(error);

      alert(
        "Swap Failed"
      );

    }
  }

  // DISCONNECT

  function disconnectWallet() {

    setWallet("");

    setBalance("0");

    setBanhmiBalance("0");

  }

  // LANDING PAGE

if (!wallet) {

  return (

    <div
      style={{
        width: "100%",
        height: "100vh",
        backgroundImage: `url(${bg})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        position: "relative",
        overflow: "hidden",
        fontFamily: "Arial",
      }}
    >

      {/* DARK OVERLAY */}

      <div
        style={{
          position: "absolute",
          inset: 0,
          background:
            "rgba(0,0,0,0.72)",
          backdropFilter:
            "blur(2px)",
        }}
      />

      {/* GLOW EFFECT */}

      <div
        style={{
          position: "absolute",
          width: "900px",
          height: "900px",
          borderRadius: "50%",
          background:
            "rgba(255,0,120,0.08)",
          filter: "blur(120px)",
          top: "-300px",
          right: "-150px",
        }}
      />

      {/* MAIN */}

      <div
        style={{
          position: "relative",
          zIndex: 5,
          width: "100%",
          height: "100vh",
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          gap: "80px",
          padding: "40px",
        }}
      >

        {/* LEFT SIDE */}

        <div
          style={{
            width: "650px",
            color: "white",
          }}
        >

          {/* TITLE */}

          <h1
            style={{
              fontSize: "78px",
              lineHeight: "92px",
              marginBottom: "25px",
              fontWeight: "bold",
            }}
          >
            Fast and simple
            <br />

            <span
              style={{
                background:
                  "linear-gradient(90deg,#ffcc00,#ff2d95,#9333ea)",
                WebkitBackgroundClip:
                  "text",
                WebkitTextFillColor:
                  "transparent",
              }}
            >
              trading for everyone.
            </span>

          </h1>

          {/* DESCRIPTION */}

          <div
            style={{
              width: "520px",
              padding: "28px",
              borderRadius: "28px",
              background:
                "rgba(15,15,25,0.72)",
              border:
                "1px solid rgba(255,0,150,0.25)",
              backdropFilter:
                "blur(14px)",
              marginBottom: "35px",
              boxShadow:
                "0 0 35px rgba(255,0,120,0.12)",
            }}
          >

            <div
              style={{
                width: "80px",
                height: "4px",
                borderRadius: "999px",
                background:
                  "linear-gradient(90deg,#ff2d95,#9333ea)",
                marginBottom: "22px",
              }}
            />

            <p
              style={{
                fontSize: "28px",
                lineHeight: "46px",
                color: "#f3f3f3",
                margin: 0,
              }}
            >
              BANHMI DEX is a Vietnamese
              cyberpunk exchange built for
              speed, simplicity, and the
              next generation.
            </p>

          </div>

          {/* FEATURE BOX */}

          <div
            style={{
              width: "650px",
              background:
                "rgba(15,15,25,0.72)",
              borderRadius: "30px",
              padding: "35px",
              border:
                "1px solid rgba(255,0,150,0.25)",
              backdropFilter:
                "blur(16px)",
              boxShadow:
                "0 0 40px rgba(255,0,120,0.15)",
              marginBottom: "35px",
            }}
          >

            <div
              style={{
                display: "grid",
                gridTemplateColumns:
                  "1fr 1fr",
                gap: "28px",
              }}
            >

              <div>
                <h3
                  style={{
                    color: "#ffcc00",
                    fontSize: "30px",
                    marginBottom: "8px",
                  }}
                >
                  ⚡ Fast
                </h3>

                <p
                  style={{
                    color: "#cccccc",
                    fontSize: "18px",
                    margin: 0,
                  }}
                >
                  Transactions in seconds
                </p>
              </div>

              <div>
                <h3
                  style={{
                    color: "#ff9966",
                    fontSize: "30px",
                    marginBottom: "8px",
                  }}
                >
                  📦 Simple
                </h3>

                <p
                  style={{
                    color: "#cccccc",
                    fontSize: "18px",
                    margin: 0,
                  }}
                >
                  No complex steps
                </p>
              </div>

              <div>
                <h3
                  style={{
                    color: "#66ff66",
                    fontSize: "30px",
                    marginBottom: "8px",
                  }}
                >
                  🍃 Lightweight
                </h3>

                <p
                  style={{
                    color: "#cccccc",
                    fontSize: "18px",
                    margin: 0,
                  }}
                >
                  Built for everyone
                </p>
              </div>

              <div>
                <h3
                  style={{
                    color: "#33ccff",
                    fontSize: "30px",
                    marginBottom: "8px",
                  }}
                >
                  📱 Mobile Friendly
                </h3>

                <p
                  style={{
                    color: "#cccccc",
                    fontSize: "18px",
                    margin: 0,
                  }}
                >
                  Trade on the go
                </p>
              </div>

            </div>

          </div>

          {/* BOTTOM QUOTE */}

          <div
            style={{
              width: "650px",
              padding: "24px 30px",
              borderRadius: "24px",
              background:
                "rgba(15,15,25,0.75)",
              border:
                "1px solid rgba(255,0,150,0.25)",
              display: "flex",
              justifyContent:
                "space-between",
              alignItems: "center",
              boxShadow:
                "0 0 35px rgba(255,0,120,0.12)",
            }}
          >

            <p
              style={{
                fontSize: "26px",
                margin: 0,
                color: "white",
              }}
            >
              Like buying a bánh mì:
              {" "}

              <span
                style={{
                  color: "#ffcc00",
                  fontWeight: "bold",
                }}
              >
                quick,
              </span>

              {" "}

              <span
                style={{
                  color: "#ff9966",
                  fontWeight: "bold",
                }}
              >
                easy,
              </span>

              {" "}

              <span
                style={{
                  color: "#ff2d95",
                  fontWeight: "bold",
                }}
              >
                no confusion.
              </span>

            </p>

            <div
              style={{
                fontSize: "38px",
              }}
            >
              🥖
            </div>

          </div>

        </div>

        {/* RIGHT CONNECT BOX */}

        <div
          style={{
            width: "400px",
            background:
              "rgba(10,10,20,0.84)",
            borderRadius: "40px",
            padding: "42px",
            backdropFilter:
              "blur(20px)",
            border:
              "1px solid rgba(255,0,150,0.22)",
            boxShadow:
              "0 0 50px rgba(255,0,120,0.2)",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            position: "relative",
            overflow: "hidden",
          }}
        >

          {/* GLOW */}

          <div
            style={{
              position: "absolute",
              width: "220px",
              height: "220px",
              borderRadius: "50%",
              background:
                "rgba(255,0,120,0.08)",
              filter: "blur(80px)",
              top: "-90px",
              right: "-90px",
            }}
          />

          {/* LOGO */}

          <div
            style={{
              width: "130px",
              height: "130px",
              borderRadius: "50%",
              background:
                "linear-gradient(180deg,#ffd54f,#ffb300)",
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
              marginBottom: "30px",
              boxShadow:
                "0 0 35px rgba(255,200,0,0.4)",
            }}
          >

            <img
              src={token}
              alt=""
              style={{
                width: "92px",
              }}
            />

          </div>

          <h2
            style={{
              color: "white",
              fontSize: "56px",
              lineHeight: "66px",
              textAlign: "center",
              marginBottom: "14px",
              fontWeight: "bold",
            }}
          >
            Welcome to
            <br />

            <span
              style={{
                color: "#ffcc00",
              }}
            >
              BANHMI
            </span>

          </h2>

          <p
            style={{
              color: "#cccccc",
              fontSize: "18px",
              marginBottom: "35px",
            }}
          >
            Vietnamese Cyberpunk DEX
          </p>

          {/* STATUS */}

          <div
            style={{
              width: "100%",
              background:
                "rgba(255,255,255,0.05)",
              borderRadius: "22px",
              padding: "22px",
              marginBottom: "18px",
              display: "flex",
              justifyContent:
                "space-between",
              alignItems: "center",
            }}
          >

            <div>

              <p
                style={{
                  margin: 0,
                  color: "white",
                  fontSize: "24px",
                }}
              >
                OPN Chain
              </p>

              <p
                style={{
                  margin: 0,
                  color: "#999",
                  fontSize: "16px",
                }}
              >
                Testnet
              </p>

            </div>

            <div
              style={{
                width: "14px",
                height: "14px",
                borderRadius: "50%",
                background: "#00ff66",
              }}
            />

          </div>

          <div
            style={{
              width: "100%",
              background:
                "rgba(255,255,255,0.05)",
              borderRadius: "22px",
              padding: "22px",
              marginBottom: "35px",
              display: "flex",
              justifyContent:
                "space-between",
              alignItems: "center",
            }}
          >

            <div>

              <p
                style={{
                  margin: 0,
                  color: "white",
                  fontSize: "24px",
                }}
              >
                BANHMI Token
              </p>

              <p
                style={{
                  margin: 0,
                  color: "#999",
                  fontSize: "16px",
                }}
              >
                $BANHMI
              </p>

            </div>

            <div
              style={{
                width: "14px",
                height: "14px",
                borderRadius: "50%",
                background: "#00ff66",
              }}
            />

          </div>

          {/* BUTTON */}

          <button
            onClick={connectWallet}
            style={{
              width: "100%",
              padding: "22px",
              borderRadius: "22px",
              border: "none",
              background:
                "linear-gradient(90deg,#9333ea,#ff2d95)",
              color: "white",
              fontSize: "28px",
              fontWeight: "bold",
              cursor: "pointer",
              boxShadow:
                "0 0 30px rgba(255,0,120,0.35)",
            }}
          >
            Connect Wallet
          </button>

        </div>

      </div>

    </div>

  );
}
  // MAIN PAGE

  return (

    <div
      style={{
        width: "100%",
        minHeight: "100vh",
        backgroundImage: `url(${bg})`,
        backgroundSize: "cover",
        color: "white",
        padding: "30px",
        fontFamily: "Arial",
      }}
    >

      {/* TOP BAR */}

      <div
        style={{
          display: "flex",
          justifyContent:
            "space-between",
          alignItems: "center",
          marginBottom: "40px",
        }}
      >

        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "15px",
          }}
        >

          <img
            src={token}
            alt=""
            style={{
              width: "70px",
            }}
          />

          <div>

            <h1
              style={{
                color: "#ffcc00",
                margin: 0,
              }}
            >
              BANHMI DEX
            </h1>

            <p
              style={{
                color: "#ff2d95",
                margin: 0,
              }}
            >
              OPN CHAIN
            </p>

          </div>

        </div>

        <div
          style={{
            display: "flex",
            gap: "20px",
            alignItems: "center",
          }}
        >

          <div
            style={{
              background:
                "rgba(0,0,0,0.6)",
              padding: "15px",
              borderRadius: "15px",
            }}
          >
            {balance} OPN
          </div>

          <div
            style={{
              background:
                "rgba(0,0,0,0.6)",
              padding: "15px",
              borderRadius: "15px",
            }}
          >
            {banhmiBalance} BANHMI
          </div>

          <button
            onClick={disconnectWallet}
            style={{
              padding: "15px 20px",
              borderRadius: "15px",
              border: "none",
              background:
                "linear-gradient(90deg,#ff0066,#9333ea)",
              color: "white",
              cursor: "pointer",
              fontWeight: "bold",
            }}
          >
            Disconnect
          </button>

        </div>

      </div>

      {/* SWAP BOX */}

      <div
        style={{
          maxWidth: "600px",
          margin: "40px auto",
          background:
            "rgba(10,10,20,0.75)",
          padding: "30px",
          borderRadius: "30px",
          border:
            "1px solid rgba(255,0,150,0.3)",
        }}
      >

        <h2
          style={{
            fontSize: "42px",
            marginBottom: "10px",
          }}
        >
          SWAP
        </h2>

        <p
          style={{
            color: "#aaaaaa",
            marginBottom: "25px",
          }}
        >
          Trade tokens instantly
        </p>

        <div
          style={{
            background:
              "rgba(255,255,255,0.04)",
            padding: "20px",
            borderRadius: "20px",
            marginBottom: "20px",
          }}
        >

          <p
            style={{
              color: "#cccccc",
              marginBottom: "12px",
            }}
          >
            Amount
          </p>

          <input
            placeholder="0.0"
            value={amount}
            onChange={(e) =>
              setAmount(e.target.value)
            }
            style={{
              width: "100%",
              background: "transparent",
              border: "none",
              color: "white",
              fontSize: "42px",
              outline: "none",
            }}
          />

        </div>

        <button
          onClick={approveToken}
          style={{
            width: "100%",
            padding: "18px",
            borderRadius: "18px",
            border: "none",
            background:
              "linear-gradient(90deg,#ff9900,#ff0066)",
            color: "white",
            fontSize: "20px",
            fontWeight: "bold",
            cursor: "pointer",
            marginBottom: "20px",
          }}
        >
          Approve BANHMI
        </button>

        <button
          onClick={swapToken}
          style={{
            width: "100%",
            padding: "20px",
            borderRadius: "20px",
            border: "none",
            background:
              "linear-gradient(90deg,#9333ea,#ff2d95)",
            color: "white",
            fontSize: "22px",
            fontWeight: "bold",
            cursor: "pointer",
          }}
        >
          Swap Tokens
        </button>

      </div>

    </div>

  );
}

export default App;