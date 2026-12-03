#  Assignments-git reset (--soft, --mixed, --hard) • HEAD • git revert**

---

## Instructions

- Use your assignment repository (recommended name: CodingGita_assignments repo).
- Complete all 4 assignments in order.
- Take screenshots where asked.
- Submit the **GitHub repository link** along with the required screenshots.

**Before you start:**  
Make sure your working directory is clean (`git status`).  
Run `git log --oneline` frequently so you can see the commit history clearly.

---

## Assignment 1 – Understanding HEAD and Basic Reset (Easy)

**Goal:** Practice viewing history and using a simple mixed reset.

1. Create or open your practice repository.
2. Make three simple commits (you can create/edit a file called `notes.txt`):
   - Commit 1: Add some text → commit message `"First note"`
   - Commit 2: Add more text → commit message `"Second note"`
   - Commit 3: Add more text → commit message `"Third note"`
3. Run:
   ```bash
   git log --oneline
   ```
4. Reset to the previous commit using:
   ```bash
   git reset HEAD~1
   ```
5. Run `git log --oneline` and `git status` again.
6. Observe what happened to the latest commit and the file changes.

**Submit:**
- Screenshot of `git log --oneline` **before** reset
- Screenshot of `git log --oneline` and `git status` **after** reset
- Repository link

---

**Answer**

<img width="1916" height="1018" alt="#A-1 1" src="https://github.com/user-attachments/assets/3c90d51a-acb0-4f1e-b6d4-5faa7e0e7e90" />

<img width="1916" height="1016" alt="#A-1 2" src="https://github.com/user-attachments/assets/5980f5d3-4443-49c4-9665-c31565cc9535" />

<img width="1912" height="1017" alt="#A-1 3" src="https://github.com/user-attachments/assets/2854ad74-fa3a-4f7b-946e-50f33895fa2f" />

- Repository link = https://github.com/Kashyapkatariya/Day16_Assignment