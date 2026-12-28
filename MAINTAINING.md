# Maintaining the portfolio

[Portfolio](README.md) · [Example case study](projects/school-bridge/README.md)

The root README is the GitHub overview. The site in `index.html` works as a static page and uses relative paths under the repository name. Open the file in a browser to preview it locally. No build or API key is required.

## Adding a project

1. Create a branch and add a folder under `projects/` using a short lowercase name with hyphens.
2. Write a README in the project lead’s voice using the questions below. Include a one-page PDF for readers who want a brief they can share.
3. Link the case study and PDF from the root README. Update the website with the same project name, figures, release status and reporting date. Use paths relative to the page so links work under the project URL.
4. Open a pull request. Read the rendered Markdown on GitHub and check the site on a phone and desktop. Open the PDF, exercise the language switch and check every link.
5. Keep application builds, credentials, learner data and private development notes in the appropriate application repository. Check file contents and metadata before pushing a public branch.

## Questions for a case study

| Section | What to record |
| --- | --- |
| Problem | Who needed what, and how would the user recognize success? |
| Responsibility | What decisions did you own? Who contributed, and how did you use development tools? |
| Baseline | What dates, budget, scope and release stage did you commit to? What changed? |
| Delivery | How did the actual date, spending and scope compare with the original plan? |
| Risk | Which alternative did you set aside? What evidence showed that the chosen approach worked? |
| Outcome | What did users actually do? How many people took part? What remains uncertain? |
| Maintenance | Who will review changes and reproduce a release? What would justify expansion? |

Report actual spending minus the original budget in the same currency. For a zero budget, give the dollar difference only. State the reporting period and identify any excluded labor or recurring expenses.

## Publishing boundaries

The file `school-bridge.html` at the repository root is an existing privacy policy. Keep that filename and location stable. Put all case studies under `projects/`. Review policy wording separately when app behavior changes.

If GitHub Pages serves the root of `main`, merging changes to the site can publish them. Check the existing Pages source and domain before changing settings. After any release, verify both the portfolio and the existing policy address.
