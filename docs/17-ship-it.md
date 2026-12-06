# Chapter 17: Ship it, PR, CI/CD and deploy

## 1. Pull request

```
Open a PR for the backend work.
```

Claude uses the GitHub CLI (`gh pr create`) and fills in [the PR template](../.github/pull_request_template.md): summary, testing, screenshots.

## 2. CI on every pull request

[`.github/workflows/ci.yml`](../.github/workflows/ci.yml): **Lint → Typecheck → Unit tests → E2E tests → Build.** Every PR must pass all five.

When a run fails, give Claude the real log:

```
CI failed. Here is the log: <paste>
```

In the video, the E2E step failed because `STRIPE_SECRET_KEY` was undefined in CI. The fix is a **reference** to a GitHub secret (`${{ secrets.STRIPE_SECRET_KEY }}`). The key itself goes in *GitHub → Settings → Secrets and variables → Actions*, never in the file.

## 3. Deploy with Vercel

1. Import the repo in Vercel. Every merge to `main` deploys automatically.
2. Add the environment variables from [`.env.example`](../.env.example) in *Vercel → Project → Settings → Environment Variables*. Use **test mode** Stripe keys until you go live.
3. In Stripe, add a webhook endpoint `https://<your-domain>/api/webhooks/stripe` for `checkout.session.completed`, and put its signing secret in `STRIPE_WEBHOOK_SECRET`.
4. Run the migrations against the production database **yourself** (`npm run db:migrate` with the production `DATABASE_URL`). The Supabase MCP stays on the dev project.

## 4. Daily health check

[`.github/workflows/health.yml`](../.github/workflows/health.yml) runs [`e2e/smoke.spec.ts`](../e2e/smoke.spec.ts) against the live site every morning. Set the repo variable `PRODUCTION_URL` to turn it on.

## Common mistake

Pasting a secret key into code or a workflow file to make CI pass. It stays in git history forever. GitHub secrets + Vercel env vars, and the `protect.sh` hook blocks `.env`.
