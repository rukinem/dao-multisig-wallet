const { ethers } = require("hardhat");
async function main() {
  const C = await ethers.getContractFactory("DaoMultisigWallet");
  const c = await C.deploy();
  await c.waitForDeployment();
  console.log("DaoMultisigWallet deployed to:", await c.getAddress());
}
main().catch(e => { console.error(e); process.exitCode = 1; });
