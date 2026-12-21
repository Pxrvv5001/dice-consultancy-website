# Team workflow

Vercel (free plan) only deploys commits whose latest author is the project owner (`Pxrvv5001`).
To keep deployments working, **nobody except the owner pushes to `main`**.
Everyone else works on their own branch, and the owner merges it.

## For Ujwal: daily work

```bash
# one time
git fetch origin
git checkout ujwal

# every time you start work
git pull origin main        # bring in the latest main
# ...edit files...
git add .
git commit -m "describe the change"
git push origin ujwal
```

Then tell Pxrvv5001 that the branch is ready.

Notes:
- Never run `git push origin main`.
- Vercel may show a "blocked" or failed status on the `ujwal` branch. That is expected and harmless.
- Make sure `git config user.email` is your own email, so your work is credited to you.

## For Pxrvv5001: merging Ujwal's work

```bash
git checkout main
git pull origin main
git fetch origin
git merge --no-ff origin/ujwal -m "Merge Ujwal's changes"
npm run build               # confirm the site still builds
git push origin main
```

`--no-ff` always creates a merge commit, authored by whoever runs the command. That makes the
newest commit on `main` yours, which is what lets Vercel deploy.

After the merge, tell Ujwal to run `git pull origin main` on his branch.

## Merge conflicts

If the merge stops with conflicts, open the files git lists, keep the correct version,
then run:

```bash
git add .
git commit
git push origin main
```

To cancel a merge that went wrong: `git merge --abort`.
