# Commit comments for recent changes
Date: 2025-11-10
Branch: 14-styling-continues

Use these suggested commit messages (one per logical change). I made the edits in the working tree; you can use these messages when you run git commit.

1) refactor(icons): standardize icon components with shared IconProps, remove corner maps

Files:
- src/icons/icon-props.ts
- src/icons/icon-mappings.ts
- src/icons/delete-icon.tsx
- src/icons/edit-icon.tsx

Description:
- Introduce a shared `IconProps` type (currently minimal) so all `*-icon.tsx` files can import a common type.
- Remove `cornerMap` and `cornerRadiusMap` from `icon-mappings.ts` to simplify icon code.
- Convert `delete` and `edit` icons to be prop-less and to use `class="w-full h-full"` + `preserveAspectRatio` so SVGs fill their parent container.

Suggested commit command and message:

git add -A
git commit -m "refactor(icons): standardize icon components with shared IconProps; remove corner maps; make SVGs fill parent"

---

2) fix(button): allow ButtonIcon to be submit; use in DisplayUser delete form

Files:
- src/components/button-icon.tsx
- src/components/display-user.tsx

Description:
- `ButtonIcon` gained a `type` prop so it can be used as `type=\"submit\"` inside forms.
- Updated `DisplayUser` to pass `type="submit"` for the delete button so the form actually posts.

Suggested commit command and message:

git add src/components/button-icon.tsx src/components/display-user.tsx
git commit -m "fix(button): allow ButtonIcon to be submit; use in DisplayUser delete form"

---

3) feat(button): add size prop to ButtonIcon and ButtonLink; icons fill button

Files:
- src/components/button-icon.tsx
- src/components/button-link.tsx

Description:
- Added a `size?: 'xs'|'sm'|'md'|'lg'` prop to `ButtonIcon` and `ButtonLink`.
- `ButtonIcon` maps size to explicit `w- h-` classes so the icon child (SVG with `w-full h-full`) fills the button while keeping aspect ratio.

Suggested commit command and message:

git add src/components/button-icon.tsx src/components/button-link.tsx
git commit -m "feat(button): add size prop to ButtonIcon and ButtonLink; SVG icons fill button container"

---

4) style(button): add padding for ButtonIcon sizes

Files:
- src/components/button-icon.tsx

Description:
- Adjusted the size map to add sensible padding per size (xs→lg) so icons are not cramped against button edges.

Suggested commit command and message:

git add src/components/button-icon.tsx
git commit -m "style(button): add padding for ButtonIcon sizes to improve spacing"

---

5) docs: add commit comments file

Files:
- COMMIT_COMMENTS.md (this file)

Suggested commit command and message:

git add COMMIT_COMMENTS.md
git commit -m "docs: add COMMIT_COMMENTS.md with suggested commit messages"

---

If you prefer to create a single aggregated commit instead of several focused ones, use this message:

git add -A
git commit -m "chore(ui): update icons and button components — standardize icons, add button size and padding, enable submit on ButtonIcon"

Let me know if you want me to run the commit & push for you, or to split/adjust these messages. I'm leaving the working tree untouched so you can commit manually.
