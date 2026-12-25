## Summary

- What workflow, benchmark, prompt, or UI improvement does this PR add?

## Verification checklist

- [ ] Added or updated fictional UTF-8 sample(s) in `docs/samples/` (no secrets, formulas, or real personal data)
- [ ] Updated `catalog.json` (both English and Simplified Chinese) and `README.md` / `README.zh-CN.md` if adding a workflow
- [ ] Ran `python3 build.py` and committed generated `docs/data.js` and `workflows/*.md`
- [ ] Ran `python3 -m unittest -v` (all unit tests & independent answer checks pass)
- [ ] Ran `for file in docs/*.js; do node --check "$file"; done`
- [ ] Ran `npx --yes awesome-lint@2.3.0 README.md`
