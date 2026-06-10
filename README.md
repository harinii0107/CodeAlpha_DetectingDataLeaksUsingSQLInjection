# 🛡️ Detecting Data Leaks Using SQL Injection
### CodeAlpha Internship Project

A cloud-based security system that detects and prevents SQL injection attacks with double-layer protection and AES-256 encryption.

---

## 🌐 Live Demo
🔗 **[Click here to open the live site](#)**
> *(Replace this link with your Render deployment URL)*

---

## 🔐 How to Test the System

### Layer 1 — SQL Injection Detection (No login needed)
1. Open the live site
2. Go to **"Test SQL Injection Attacks"** section
3. Click any attack button: `Classic OR`, `Comment`, `DROP TABLE`, or `UNION`
4. Click **"FIRE ATTACK"**
5. ✅ You will see: `SQL injection attempt detected and blocked`

### Register a User (AES-256 Encrypted)
1. Fill in Username, Password, Email in the **Register** card
2. Click **"REGISTER"**
3. ✅ Password is stored encrypted in the cloud database (never plain text)

### Login
1. Enter the same Username and Password in the **Login** card
2. Click **"LOGIN"**
3. ✅ Successful login returns decrypted user info

### Layer 2 — Admin Access (Capability Code Gate)
1. Go to the **"Admin Access"** card (right side)
2. Enter the capability code :Harini@2026
3. Click **"VIEW THREAT LOG"** → See all blocked SQL injection attempts
4. Click **"VIEW ALL USERS"** → See all registered users
5. ✅ Without this code, access is completely denied

---

