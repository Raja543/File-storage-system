const hre = require("hardhat");

async function main() {
  const Upload = await hre.ethers.getContractFactory("Upload");
  const upload = await Upload.deploy();

  await upload.waitForDeployment();
  const address = await upload.getAddress();

  console.log(`Upload contract deployed on ${hre.network.name} at: ${address}`);
  console.log(`Set REACT_APP_CONTRACT_ADDRESS=${address} in client/.env`);
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
