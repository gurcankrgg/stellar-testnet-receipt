const horizon = "https://horizon-testnet.stellar.org";

async function readJson(path) {
  const response = await fetch(horizon + path, { signal: AbortSignal.timeout(10_000) });
  if (!response.ok) {
    throw new Error(response.status === 404
      ? "Transaction was not found on Stellar Testnet."
      : "Horizon returned HTTP " + response.status + ".");
  }
  return response.json();
}

function operationSummary(operation) {
  if (operation.type === "payment") {
    return {
      type: operation.type,
      asset: operation.asset_type === "native" ? "XLM" : operation.asset_code,
      amount: operation.amount,
    };
  }
  if (operation.type === "manage_data") {
    return { type: operation.type, key: operation.name };
  }
  return { type: operation.type };
}

const hash = process.argv[2];
if (!/^[a-f0-9]{64}$/i.test(hash ?? "") || process.argv.length !== 3) {
  console.error("Usage: node receipt.mjs <64-character transaction hash>");
  process.exitCode = 2;
} else {
  try {
    const path = "/transactions/" + hash.toLowerCase();
    const transaction = await readJson(path);
    const operations = transaction.successful
      ? (await readJson(path + "/operations?limit=200"))._embedded.records.map(operationSummary)
      : [];
    console.log(JSON.stringify({
      hash: transaction.hash,
      successful: transaction.successful,
      ledger: transaction.ledger,
      feeStroops: transaction.fee_charged,
      memo: transaction.memo ?? null,
      operations,
    }, null, 2));
  } catch (error) {
    console.error(error.message);
    process.exitCode = 1;
  }
}
