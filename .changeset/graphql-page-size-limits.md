---
"@omnidotdev/runa-app": patch
---

A project board loads its tasks a page of 100 at a time, so a project with more than 100 tasks still shows them all now that runa-api serves at most 100 rows per request.
