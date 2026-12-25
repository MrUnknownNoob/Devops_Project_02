# Release Board: Automated CI/CD Deployment to cPanel

A static website used to demonstrate an automated deployment pipeline: a push to `main` publishes the site to cPanel shared hosting with no manual file upload.

## Architecture

```mermaid
flowchart LR
  A[Developer on Windows] -->|git push| B[GitHub repository]
  B -->|push event| C[GitHub Actions runner]
  C -->|FTPS| D[cPanel server]
  E[Visitor] --> F[Cloudflare DNS and proxy] --> D
```

## Tools

| Area | Tool |
|---|---|
| Version control | Git |
| Repository | GitHub |
| Automation | GitHub Actions |
| Transfer | FTPS (port 21) |
| Hosting | cPanel |
| DNS and proxy | Cloudflare |
| Application | HTML, CSS, JavaScript |

## Pipeline stages

1. **Trigger:** a push to `main`, or a manual run from the Actions tab.
2. **Checkout:** the runner downloads the repository.
3. **Stamp:** the short commit ID is written into the page and added to CSS and JS links.
4. **Deploy:** changed files are uploaded to the server over FTPS.

## DevOps practices used

- **Continuous deployment:** releases happen automatically from `main`.
- **Pipeline as code:** the workflow is versioned in `.github/workflows/`.
- **Secrets management:** credentials are stored in GitHub Secrets.
- **Least privilege:** the FTP account should be limited to the site folder.
- **Traceability:** the live page shows the deployed commit.
- **Concurrency control:** deployments do not run in parallel.
- **Cache busting:** each release gets new CSS and JS links.

## Configuration

| Secret | Value |
|---|---|
| `FTP_SERVER` | FTP hostname or server IP |
| `FTP_USERNAME` | Full FTP username |
| `FTP_PASSWORD` | FTP password |

## Release

```bash
git pull origin main
git add .
git commit -m "release vX.Y.Z"
git push origin main
```

Then confirm the Actions run passed and the page shows the new commit ID.

## Rollback

```bash
git revert HEAD
git push origin main
```

## Troubleshooting

| Problem | Check |
|---|---|
| Login failed | FTP username and password secrets |
| Certificate error | Use the server hostname, not the IP |
| Old version on screen | Actions result, FTP folder, browser cache |

## Planned improvements

- Automated HTML, CSS and JS checks before deployment
- Post-deployment health check
- Pull request review before merging to `main`
