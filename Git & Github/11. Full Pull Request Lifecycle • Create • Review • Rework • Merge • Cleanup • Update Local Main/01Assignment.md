# Assignments - Full Pull Request Lifecycle | Create • Review • Rework • Merge • Cleanup

---

### Instructions
Complete all mandatory assignments in order. Use your existing practice repo (recommended name: CodingGita_Assignments) for submission.  
Take clear screenshots where asked. Submit the **GitHub repository link** or required screenshots or both as per the submission guidelines of each assignment.

**Before you start:** Make sure local `main` is clean and up to date (`git status` + `git pull origin main`).

---

### Assignment 1 – Complete PR Lifecycle with `feature/contact-form` (Mandatory)

**Goal:** Practice the full cycle: branch → file → commit → push → PR → merge → cleanup.

1. Update main:  
   `git checkout main && git pull origin main`
2. Create branch:  
   `git checkout -b feature/contact-form`
3. Create file `contact.html` with a simple heading and a short paragraph about a contact form.
4. Stage, commit and push:  
   ```bash
   git add contact.html
   git commit -m "Add contact form page"
   git push -u origin feature/contact-form
   ```
5. On GitHub: Open a Pull Request (base = `main`, compare = `feature/contact-form`). Write a clear title and description.
6. Merge the Pull Request using **“Create a merge commit”**.
7. Delete the remote branch (GitHub “Delete branch” button or `git push origin --delete feature/contact-form`).
8. Update local main using the two-command method:  
   ```bash
   git checkout main
   git fetch origin main
   git merge origin/main
   ```
9. Delete local branch:  
   `git branch -d feature/contact-form`
10. Take screenshots of:  
    (a) the merged PR  
    (b) terminal after fetch + merge  
    (c) `git branch` showing the branch is gone

**Submit:** Merged PR link + the 3 screenshots listed above.

---

 **Answer**
 
<img width="1908" height="911" alt="A-11 1" src="https://github.com/user-attachments/assets/ece9647b-050a-412a-b08c-16e9921fe9b1" />

<img width="1917" height="1017" alt="A-11 2" src="https://github.com/user-attachments/assets/71703729-185d-42e6-a251-e141ea6d14b9" />

<img width="1913" height="1018" alt="A-11 3" src="https://github.com/user-attachments/assets/de156a36-04f6-4a72-918d-ea3bcdf4352e" />

PR-LINK : https://github.com/Kashyapkatariya/Day11_Ass/pull/1