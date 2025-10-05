# SkillHive — Frontend Wireframes

This small frontend skeleton provides Thymeleaf templates and static assets for the SkillHive project wireframes. It covers these modules:

- Authentication: login, register, logout
- Skill Management: post skill, request skill, edit skill
- Skill Board & Search
- Matchmaking
- Rating & Feedback
- Profile Management

How to preview

- Static preview (simple): open any HTML file in `src/main/resources/templates` in a browser. Templates include standard href/action fallbacks so they render without a backend.
- Local static server (recommended for consistent assets): from this folder run a simple HTTP server.

PowerShell example:

```powershell
cd 'c:/Users/anikemog/Downloads/SkillHive'
python -m http.server 8000
# then open http://localhost:8000/src/main/resources/templates/index.html
```

If you integrate into a Spring Boot app place these templates in `src/main/resources/templates` and static assets in `src/main/resources/static` as already located here.

Notes

- The templates use both regular HTML attributes and Thymeleaf attributes (e.g. `href` + `th:href`) so they work as static wireframes and are also ready to be connected to a backend.
- Colors and layout were kept minimal, balanced between simple and too flashy to make screenshots that read clearly as wireframes.
