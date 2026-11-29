# CampusFest – Scalability vs Elasticity

A static college-festival information website and animated cloud-capacity comparison, hosted on Azure Blob Storage Static Website and deployed using GitHub Actions CI/CD.

## Repository structure

```text
CampusFest/
├── .github/
│   └── workflows/
│       └── deploy.yml
├── website/
│   ├── index.html
│   ├── style.css
│   ├── script.js
│   └── 404.html
└── README.md
```

## Run locally

Open `website/index.html` in a modern browser. No package installation or build process is required.

## Azure hosting

Create a StorageV2 (general-purpose v2) account with Standard performance and LRS redundancy. Enable **Static website**, set `index.html` as the index document and `404.html` as the error document. Azure creates the `$web` container and displays the Primary endpoint.

## GitHub Actions CI/CD

A push to the `main` branch that changes files under `website/`, the workflow, or this README triggers the pipeline. The workflow:

1. Checks out the repository.
2. Confirms all required site files exist.
3. Checks JavaScript syntax with Node.js.
4. Authenticates to Azure using GitHub OpenID Connect (OIDC).
5. Uploads the `website/` folder to the Azure `$web` container.
6. Requests the public site endpoint to confirm it responds successfully.

A manual run is also available using **Actions → CampusFest CI/CD → Run workflow**.

### Required GitHub configuration

**Repository secrets** (Settings → Secrets and variables → Actions → Secrets):
- `AZURE_CLIENT_ID` – Microsoft Entra application (client) ID
- `AZURE_TENANT_ID` – Microsoft Entra directory (tenant) ID
- `AZURE_SUBSCRIPTION_ID` – Azure subscription ID

**Repository variables** (Settings → Secrets and variables → Actions → Variables):
- `AZURE_STORAGE_ACCOUNT` – storage account name only
- `AZURE_STATIC_WEBSITE_URL` – complete Primary endpoint URL, including `https://`

### Azure identity and permissions

Create a Microsoft Entra app registration (service principal), then add a federated credential for the exact GitHub repository and the `main` branch. Use the GitHub Actions OIDC provider and audience `api://AzureADTokenExchange`.

Assign the service principal the **Storage Blob Data Contributor** role at the `$web` container scope where supported, rather than granting subscription-wide Contributor. This permits the workflow to upload site blobs without storing a storage account key or client secret in GitHub.

The workflow uses `azure/login@v2` with `id-token: write`. Do not commit secrets, keys, tokens or private student data to this repository.

## Chart controls and interpretation

- Move the slider to change the illustrative peak-demand assumption.
- Select **Play traffic cycle** to animate the scenario marker.
- Select **Reset simulation** to restore the default chart.

The chart values are illustrative teaching data. They are not Azure telemetry, a load test, or a configured autoscaling policy. Blob Storage Static Website hosting is a managed static-content service; this project does not configure VM or application-server autoscaling.

## Cost and cleanup

Storage capacity, transactions and outbound data transfer may incur charges. Review Azure Cost Management and delete the demonstration Resource Group when it is no longer needed.
