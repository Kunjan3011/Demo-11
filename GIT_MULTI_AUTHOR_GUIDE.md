# Git Multi-Author Commit Guide

This guide shows you how to commit different parts of your project with different authors.

## Method 1: Using `--author` flag (Recommended)

When committing, you can specify a different author for each commit:

```bash
git add <files>
git commit --author="Name <email@example.com>" -m "Commit message"
```

### Example Workflow:

**Person 1 commits backend:**
```bash
git add backend/
git commit --author="Person One <person1@example.com>" -m "Backend implementation"
```

**Person 2 commits frontend:**
```bash
git add frontend/
git commit --author="Person Two <person2@example.com>" -m "Frontend implementation"
```

## Method 2: Temporarily change git config

Before making commits, change the git config:

**For Person 1:**
```bash
git config user.name "Person One"
git config user.email "person1@example.com"
git add backend/
git commit -m "Backend implementation"
```

**For Person 2:**
```bash
git config user.name "Person Two"
git config user.email "person2@example.com"
git add frontend/
git commit -m "Frontend implementation"
```

## Method 3: Using helper scripts

Use the provided batch scripts:
- `commit_as_person1.bat` - Commit as Person 1
- `commit_as_person2.bat` - Commit as Person 2

## Quick Setup Steps:

1. **Set default author (optional):**
   ```bash
   git config user.name "Your Name"
   git config user.email "your.email@example.com"
   ```

2. **Stage and commit files with specific author:**
   ```bash
   git add <files>
   git commit --author="Author Name <author@example.com>" -m "Message"
   ```

3. **View commit history with authors:**
   ```bash
   git log --pretty=format:"%h - %an <%ae> : %s"
   ```

## Example: Committing this project

**Backend (Person 1):**
```bash
git add backend/
git commit --author="Person One <person1@example.com>" -m "Backend: FastAPI implementation with authentication and contracts"
```

**Frontend (Person 2):**
```bash
git add frontend/
git commit --author="Person Two <person2@example.com>" -m "Frontend: React app with dashboard and project management"
```

**Documentation (Person 1):**
```bash
git add *.md
git commit --author="Person One <person1@example.com>" -m "Documentation: Setup and troubleshooting guides"
```

## Verify Authors

After committing, verify the authors:
```bash
git log --format="%h - %an <%ae> - %s"
```

This will show each commit with its author name and email.

