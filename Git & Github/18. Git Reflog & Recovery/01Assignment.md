# 📝 Assignment: Git Reflog & Recovery

## 🎯 Objective
Practice recovering lost commits and reworking old commits using `git reflog`, detached HEAD, and branching strategies.

***

## 📋 Part 1: Recovery After `git reset --hard` (5 Points)

### Task
1. Create a new repository called `reflog-practice-part1`
2. Create 3 commits:
   - **C0:** `README.md` with project title
   - **C1:** `index.html` with `<h1>Welcome</h1>`
   - **C2:** `style.css` with basic styling
3. Accidentally delete C1 and C2 using `git reset --hard <C0-commit-hash>`
4. Use `git reflog` to find the lost C2 commit
5. Recover C2 (and C1) using detached HEAD + branch + merge
6. Verify all commits are restored

### Deliverables
```
✅ Screenshot of: git log --oneline BEFORE reset
✅ Screenshot of: git log --oneline AFTER reset (showing lost commits)
✅ Screenshot of: git reflog output (highlighting the commit you recovered)
✅ Screenshot of: git log --oneline AFTER recovery (showing all commits restored)
✅ Push final repository to GitHub
```

### Expected Output
```bash
# Initial state
C0 ────── C1 ────── C2 (main)

# After reset --hard
C0 (main)    [C1 & C2 lost from log]

# After recovery
C0 ────── C1 ────── C2 (main)  ← All restored!
```

***

**Answer**

<img width="1915" height="1020" alt="#A-1 1" src="https://github.com/user-attachments/assets/051bf3ed-ec37-48ab-9bff-5b0dc000daa1" />

<img width="1906" height="1017" alt="#A-1 2" src="https://github.com/user-attachments/assets/c7c9e5f5-014e-4897-a13b-d1388ff59152" />

<img width="1911" height="1022" alt="#A-1 3" src="https://github.com/user-attachments/assets/d1d9085d-7ec3-4225-b2cc-ac9bc0cc27d8" />

<img width="1910" height="1020" alt="#A-1 4" src="https://github.com/user-attachments/assets/8b0a90e1-40d8-4b77-8e8c-e2b93c954c1f" />

- Repository link = https://github.com/Kashyapkatariya/Day18_Assignment-/tree/main