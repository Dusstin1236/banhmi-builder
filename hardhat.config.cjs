require("@nomiclabs/hardhat-ethers");

module.exports = {
  solidity: "0.8.20",

  networks: {
    opn: {
      url: "https://testnet-rpc2.iopn.tech/",
      chainId: 984,
      accounts: [
        "0e42bd800fd93a8d7346735324579757e101e523c8bddf2fdfe5466d8e191c59"
      ],
    },
  },
};