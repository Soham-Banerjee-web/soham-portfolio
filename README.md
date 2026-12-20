# Soham Banerjee · GitHub Pages

The complete public site is in **docs/**. Use branch **main** and folder **/docs**. No npm, build service, server code or secret keys are required. The artwork folder retains two earlier road assets outside the published folder. Keep the font licences.

## Preview on Windows

Extract the ZIP to a fresh directory outside any other Git repository. Open PowerShell in the folder containing this README and docs. With Python 3 installed, run

```powershell
py -3 -m http.server 8000 --bind 127.0.0.1 --directory docs
```

Open http://127.0.0.1:8000/ and test dragging the cards, opening a project and scrolling through the scenes. Press Ctrl+C to stop. Opening index.html directly can block JavaScript modules.

## Publish from Windows PowerShell

These commands create a **new public repository** and publish its docs directory. The repository includes the artwork and contact details. Run them only when ready to make those public. Leave the existing fluidein-website repository alone.

Install Git and GitHub CLI if needed, then reopen PowerShell.

```powershell
winget install --id Git.Git -e
winget install --id GitHub.cli -e
```

Sign in with the account that owns the new repository. Run the following from the extracted folder.

```powershell
gh auth login --hostname github.com --web --git-protocol https
gh auth setup-git
gh auth status
```

Run the following block once. If a command fails, stop and check the error before retrying. If the repository already exists, choose a fresh name.

```powershell
& {
  $owner = gh api user --jq .login
  if ($LASTEXITCODE -ne 0 -or $owner -ine 'Soham-Banerjee-web') { throw 'Check the signed-in GitHub account.' }
  $repo = "$owner/soham-portfolio"
  if (!(Test-Path .\docs\index.html) -or (Test-Path .git)) { throw 'Use a fresh extracted folder.' }
  git init -b main
  if ($LASTEXITCODE) { throw 'Git initialisation failed.' }
  git add -- docs artwork README.md
  if ($LASTEXITCODE) { throw 'Check the extracted files.' }
  git commit -m "Publish Soham Banerjee portfolio"
  if ($LASTEXITCODE) { throw 'Check your Git name and email.' }
  gh repo create $repo --public --source=. --remote=origin --push
  if ($LASTEXITCODE) { throw 'Check repository creation and push before continuing.' }
  gh api --method POST "repos/$repo/pages" -f 'source[branch]=main' -f 'source[path]=/docs'
  if ($LASTEXITCODE) { throw 'Check Settings > Pages and select main and /docs.' }
  gh api --method PUT "repos/$repo/pages" -f 'cname=soham.fluidein.com'
  if ($LASTEXITCODE) { throw 'Check the custom domain in Settings > Pages.' }
  gh api "repos/$repo/pages" --jq '{status,html_url,cname,source}'
}
```

If Pages is already enabled, use Settings > Pages > Deploy from a branch and select main and /docs. Confirm that the custom domain is soham.fluidein.com. Check the Pages build under Actions. The first build can take a few minutes.

## Domain and HTTPS

No command above edits DNS. The included docs/CNAME sets the intended hostname. The subdomain will work only after the corresponding DNS record is in place. Verify domain ownership in GitHub before pointing DNS at Pages.

When separately ready to connect the subdomain, check the **soham** record only. Its intended type is CNAME and target is **soham-banerjee-web.github.io**. Leave the apex, www, mail and other records unchanged. If an existing soham record serves another site, resolve that conflict before proceeding. After the DNS check and certificate issuance succeed, enable Enforce HTTPS under Settings > Pages. Check https://soham.fluidein.com/ in a private window.

## Later updates

Edit docs/index.html for page content, docs/js/content.js for project descriptions, docs/js/main.js for behaviour and docs/style.css for styling. Keep both hero image references in sync when changing the portrait. Preview locally, then run

```powershell
git add -- docs
git diff --cached --stat
git commit -m "Update portfolio"
git push origin main
```

[GitHub CLI repository creation](https://cli.github.com/manual/gh_repo_create) · [Pages API](https://docs.github.com/en/rest/pages/pages) · [Custom domains](https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site/managing-a-custom-domain-for-your-github-pages-site)
