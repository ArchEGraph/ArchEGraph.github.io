# ArchEGraph.github.io

Static GitHub Pages site for ArchEGraph.

## Included content

- ArchEGraph project overview
- Dataset summary and split information
- Reused project figures and visualization GIF
- Embedded Hugging Face Space iframe
- Anonymous leaderboard scaffold powered by JSON data files

## Local preview

```bash
cd /home/yihui/arche/ArchEGraph.github.io
python -m http.server 8000
```

Then open `http://localhost:8000`.

## Publish as GitHub Pages

If the target account or organization is `ArchEGraph`, the user-site repository name should be:

```text
ArchEGraph.github.io
```

Suggested commands after creating the remote repository on GitHub:

```bash
cd /home/yihui/arche/ArchEGraph.github.io
git init
git branch -M main
git add .
git commit -m "Initial ArchEGraph Pages site"
git remote add origin git@github.com:ArchEGraph/ArchEGraph.github.io.git
git push -u origin main
```

## Anonymous publishing notes

- The site does not render author biographies or contributor lists.
- Leaderboard entries are anonymous IDs by default.
- If stricter anonymity is required, avoid linking personal profiles in repository settings and commit with an organization-owned identity.