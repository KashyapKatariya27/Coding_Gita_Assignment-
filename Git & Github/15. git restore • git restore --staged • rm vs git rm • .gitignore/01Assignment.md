# Assignment - git restore • git restore --staged • rm vs git rm vs git rm --cached • .gitignore

---

## Instructions

- Use your CodingGita_assignments repository.
- Complete all assignments in order.
- Take screenshots where asked.
- Submit the **GitHub repository link** along with the required screenshots.

**Before you start:** Make sure your working directory is clean (`git status`).

---

## Assignment 1 – Practice `git restore` and `git restore --staged`

**Goal:** Understand how staging and unstaging works with `git restore`.

1. Create a new file named `profile.txt` and write 3–4 lines about your favorite programming topic.
2. Run `git status` and note that the file is **untracked**.
3. Try the command:
```bash
git restore profile.txt
```
Observe that it does **not** work (because the file is untracked).
4. Stage the file:
```bash
git add profile.txt
```
5. Unstage it using:
```bash
git restore --staged profile.txt
```
6. Run `git status` again and confirm the file is back to untracked / unstaged.
7. Now stage and commit the file properly:
```bash
git add profile.txt
git commit -m "Add profile.txt"
```

**Submit:**
- Screenshot of `git status` when the file was untracked
- Screenshot after using `git restore --staged`
- Repository link

---

**Answer**

<img width="1916" height="1010" alt="#A-1 1" src="https://github.com/user-attachments/assets/f17149a6-14d6-4dea-9ab0-0a926ce60078" />

<img width="1916" height="1015" alt="#A-1 2" src="https://github.com/user-attachments/assets/0b39c819-38a5-4941-84df-b9beac7b86ce" />

- Repository link = https://github.com/Kashyapkatariya/Day15_assignment