async function main() {

  const Router =
    await ethers.getContractFactory(
      "BANHMIRouter"
    );

  const router =
    await Router.deploy();

  await router.deployed();

  console.log(
    "BANHMI Router deployed to:",
    router.address
  );
}

main()
  .then(() => process.exit(0))
  .catch((error) => {
    console.error(error);
    process.exit(1);
  });