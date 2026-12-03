# Git Stash Assignments 

***

## Assignment A - Practical
**Title:** “My First Stash”

**Submit:** Repo with `assignmentA.md` (answers + 2–3 screenshots).

### Setup (5 mins)

```bash
# Create repo on GitHub: git-stash-A-<username>
git clone <repo-url>
cd git-stash-A-<username>

echo "# Stash Practice" > README.md
git add README.md
git commit -m "Initial commit"
git push -u origin main
```

***

### Task A1 — Basic Stash (10 mins)

1. On `main`:
   - Edit `README.md`.
   - Create `notes.txt` (don’t add it to Git).

2. Run:
   ```bash
   git stash
   git stash -u
   git stash list
   ```
   - Take 1 screenshot of `git stash list`.

3. Answer in `assignmentA.md`:
   - Q1: How many stashes do you see? Which is latest (`stash@{0}` or `stash@{1}`)?
   - Q2: Which stash has `notes.txt`? How do you know?

4. Run:
   ```bash
   git stash pop
   git stash list
   ```
   - Take 1 screenshot.

5. Answer:
   - Q3: What happened to the stash list after `pop`? (2 lines)

***

**Answer**

<img width="1902" height="1011" alt="#A-1 1" src="https://github.com/user-attachments/assets/3a36d9a0-5125-4760-91e6-1d14afb9afc8" />

<img width="1911" height="1020" alt="#A-1 2" src="https://github.com/user-attachments/assets/640abb06-4280-4c4d-8727-76ba8fea1c1b" />
