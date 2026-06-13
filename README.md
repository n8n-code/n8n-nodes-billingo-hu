# @n8n-dev/n8n-nodes-billingo-hu

![billingo-hu Banner](banner.svg)

[![npm version](https://img.shields.io/npm/v/@n8n-dev/n8n-nodes-billingo-hu.svg)](https://www.npmjs.com/package/@n8n-dev/n8n-nodes-billingo-hu)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)

---

**Stop writing billingo-hu API integrations by hand.**

Every time you connect n8n to billingo-hu, you waste hours mapping endpoints, defining parameters, and debugging schemas. You copy-paste from docs, fix edge cases, and pray nothing breaks.

**What if connecting n8n to billingo-hu took 5 minutes, not half a day?**

This node gives you **8+ resources** out of the box: **Bank Account**, **Currency**, **Document**, **Document Block**, **Organization**, and 3 more: with full CRUD operations, typed parameters, and zero manual configuration.

---

## What You Get

- **Zero boilerplate**: Resources, operations, and fields are pre-configured and ready to use
- **Full CRUD**: Create, read, update, and delete support where the API allows it
- **Typed parameters**: No more guessing field types
- **Built-in auth**: API key authentication, ready to go
- **Declarative**: Native n8n performance, no custom execute() overhead

---

## Install

```bash
npm install @n8n-dev/n8n-nodes-billingo-hu
```

**Or in n8n:**
1. **Settings → Community Nodes → Install**
2. Search: `@n8n-dev/n8n-nodes-billingo-hu`
3. Click **Install**

---

## Quick Start

1. Install the node (above)
2. Add credentials: **billingo-hu API** → paste your API key
3. Drag the **billingo-hu** node into your workflow
4. Pick a resource → pick an operation → done.

That's it. No configuration files. No code. It just works.

---

## Resources

<details>
<summary><b>Bank Account</b> (5 operations)</summary>

- Get List all bank account
- Post Create a bank account
- Delete a bank account
- Get Retrieve a bank account
- Put Update a bank account

</details>

<details>
<summary><b>Currency</b> (1 operations)</summary>

- Get currencies exchange rate

</details>

<details>
<summary><b>Document</b> (12 operations)</summary>

- Get List all documents
- Post Create a document
- Get Retrieve a document
- Post Cancel a document
- Post Create a document from proforma
- Get Download a document in PDF format
- Get Retrieve a document Online Sz mla status
- Delete all payment history on document
- Get Retrieve a payment histroy
- Put Update payment history
- Get Retrieve a document download public URL
- Post Send invoice to given email adresses

</details>

<details>
<summary><b>Document Block</b> (1 operations)</summary>

- Get List all document blocks

</details>

<details>
<summary><b>Organization</b> (1 operations)</summary>

- Get Retrieve a organization data

</details>

<details>
<summary><b>Partner</b> (5 operations)</summary>

- Get List all partners
- Post Create a partner
- Delete a partner
- Get Retrieve a partner
- Put Update a partner

</details>

<details>
<summary><b>Product</b> (5 operations)</summary>

- Get List all product
- Post Create a product
- Delete a product
- Get Retrieve a product
- Put Update a product

</details>

<details>
<summary><b>Util</b> (1 operations)</summary>

- Get Convert legacy ID to v3 ID

</details>

---

## Why This Node?

**Without this node:**
- Hours of manual API integration
- Copy-pasting from billingo-hu docs
- Debugging auth, pagination, error handling
- Maintaining your own client code

**With this node:**
- Install → configure → use. 5 minutes.
- Auto-generated from the official billingo-hu OpenAPI spec
- Always up to date when the API changes
- Native n8n performance

---

## Auto-Generated
This node was auto-generated from the official **billingo-hu** OpenAPI specification using
[@n8n-dev/n8n-openapi-node-ultimate](https://github.com/kelvinzer0/n8n-openapi-node-ultimate),
then validated against the live API so you get accurate types and real parameters, not guesswork.

When the billingo-hu API updates, this node updates too.

---


## License

MIT © [kelvinzer0](https://github.com/n8n-code)
