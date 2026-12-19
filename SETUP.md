# SETU Lab website: setup

These files go on top of a fresh copy of the al-folio template (the same theme as your personal site).

## 1. Create the repository

1. On GitHub, create an organisation for the lab (for example `setu-research`), so the site doesn't belong to one person. Free.
2. Open https://github.com/alshedivat/al-folio, click **Use this template → Create a new repository**.
   - Owner: the organisation. Name: `setu-research.github.io` (organisation name + `.github.io`).
   - The site will then live at `https://setu-research.github.io`.

## 2. Upload these files

In the new repo, **Add file → Upload files**, and drag in everything from this folder
(`_config.yml`, `_data`, `_pages`, `_news`, `_bibliography`, `assets`). Same-named files are replaced. Commit.

If the organisation name is not `setu-research`, change one line in `_config.yml`:
`url: https://<your-org>.github.io`

## 3. Turn on the site

1. **Settings → Actions → General → Workflow permissions**: choose _Read and write permissions_, save.
2. Wait for the **Deploy site** action to finish (Actions tab, about 5 minutes).
3. **Settings → Pages**: Source _Deploy from a branch_, branch `gh-pages`, folder `/ (root)`, save.

## Everyday edits

| To change          | Edit                                                                        |
| ------------------ | --------------------------------------------------------------------------- |
| Lab name           | `title:` in `_config.yml` (all pages use it)                                |
| Members            | `_data/members.yml` (photos: `assets/img/members/`, then `photo: name.jpg`) |
| News               | add a file to `_news/` like `lab_launch.md`                                 |
| Papers             | add BibTeX to `_bibliography/papers.bib`                                    |
| Application form   | `apply_url:` at the top of `_pages/mentorship.md`                           |
| Lab email / GitHub | `_data/socials.yml`, then `social: true` in `_pages/about.md`               |

Paper example for `papers.bib`:

```
@article{huda2027example,
  title    = {Example title},
  author   = {Huda, S. M. Asiful and Nabi, Ahmadun},
  journal  = {IEEE Transactions on Neural Networks and Learning Systems},
  year     = {2027},
  selected = {true}
}
```

al-folio's demo pages (blog, CV, projects, teaching, …) are switched off in `_config.yml` under `exclude:`. You can also delete them.
