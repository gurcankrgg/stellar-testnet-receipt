# Stellar Testnet Receipt

Inspect a Stellar Testnet transaction from its hash. The CLI shows the ledger, fee in stroops, memo, and operation types. For payments and account data writes, it also shows the payment amount or data key.

## Run

Requires Node.js 22 or later.

    node receipt.mjs 3892b4b5cc4f08d7c093a61ee5411e0712a3ea3a8725ba40ad85d78c7e2eb063

This example is the AgentMesh Testnet receipt. The tool reads public Horizon data without an API key. Testnet resets can remove older transactions.

[Horizon transaction endpoint](https://developers.stellar.org/docs/data/apis/horizon/api-reference/retrieve-a-transaction) · [Horizon operations endpoint](https://developers.stellar.org/docs/data/apis/horizon/api-reference/retrieve-a-transactions-operations)
