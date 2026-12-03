## 📋 Part 2: Reworking Old Commit (5 Points)

### Task
1. Create a new repository called `reflog-practice-part2`
2. Create 3 commits:
   - **C0:** `README.md` with just title
   - **C1:** `app.js` with basic function
   - **C2:** `utils.js` with helper functions
3. Realize you need to add description to README (C0) without losing C1 and C2
4. Create a branch at C0: `git switch -c rework/readme-update <C0-hash>`
5. Update README.md with description, commit
6. Merge the branch back to main
7. Verify C0, C1, and C2 are all preserved

### Deliverables
```
✅ Screenshot of: git log --oneline BEFORE creating branch
✅ Screenshot of: git branch output (showing both branches)
✅ Screenshot of: git log --oneline --graph (showing merge)
✅ Screenshot of: Final README.md content
✅ Push final repository to GitHub
```

### Expected Output
```bash
# Before rework
C0 ────── C1 ────── C2 (main)

# After rework + merge
      C3 (README update) ─┐
                          │
C0 ────── C1 ────── C2 ─── Merge (main)

All commits preserved!
```

***

**Answwer**

<img width="1911" height="1015" alt="#A-2 1" src="https://github.com/user-attachments/assets/30e3765a-0891-4742-b8b6-929035c58338" />

<img width="1915" height="1018" alt="#A-2 2" src="https://github.com/user-attachments/assets/ec4398f0-db84-4ec3-8691-9e048d435e19" />

<img width="1903" height="1012" alt="#A-2 3" src="https://github.com/user-attachments/assets/b9e7df86-926a-4b91-b020-410bb07845d7" />

<img width="1916" height="1018" alt="#A-2 4" src="https://github.com/user-attachments/assets/9804e0f9-2eae-4b9f-8730-eb57e838e344" />

- Repository link = https://github.com/Kashyapkatariya/Day18_Assignment-/tree/mainhttps://github.com/Kashyapkatariya/Day18_Assignment-/tree/main