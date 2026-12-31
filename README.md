# Personal CV — Iskandar Nuhu

Live portfolio site built with React and Tailwind CSS, hosted on AWS S3 + CloudFront.

## Tech Stack

- **Frontend:** React, Tailwind CSS
- **Hosting:** AWS S3 (static site) + CloudFront (CDN)
- **DNS:** Route 53
- **CI/CD:** GitHub Actions (automated deploy on push)

## Running Locally

```bash
npm install
npm start
```

## Deployment

```bash
npm run build
aws s3 sync build/ s3://<your-bucket-name> --delete
```

CloudFront invalidation after deploy:

```bash
aws cloudfront create-invalidation --distribution-id <your-distribution-id> --paths "/*"
```

## Infrastructure

Infrastructure is managed with Terraform. See the separate infrastructure repository for the full setup including:

- S3 bucket with static website hosting
- CloudFront distribution with HTTPS
- Route 53 DNS records
- GitHub Actions OIDC for keyless deployments
