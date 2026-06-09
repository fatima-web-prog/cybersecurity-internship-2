# 🛡️ Week 5 Internship Report  
## Ethical Hacking & Exploiting Vulnerabilities

---

## 📌 Introduction
This week focused on learning ethical hacking techniques in a controlled lab environment.  

### 🎯 Objectives
- Reconnaissance of web applications  
- SQL Injection testing and exploitation  
- SQLMap-based vulnerability detection  
- CSRF protection implementation and testing  
- Secure coding practices  

---

## 🧰 Environment Setup
The following tools were used:

- Kali Linux  
- Node.js  
- Express.js  
- SQLite  
- SQLMap  
- Burp Suite  
- Nmap  
- Nikto  
- npm audit  

---

## 🌐 Web Application Setup
A Node.js login application was created using **Express.js** and **SQLite**.

⚠️ The application intentionally contained a **SQL Injection vulnerability** for learning purposes.

---

## 🔍 Reconnaissance Phase
Reconnaissance was performed using:

- Nmap → Network scanning  
- Nikto → Web server vulnerability scanning  
- npm audit → Dependency vulnerability analysis  

---

## 💉 SQL Injection Testing
- Manual SQL Injection attempts were performed  
- SQLMap was used for automated exploitation testing  
- Login bypass was successfully achieved, confirming vulnerability  

---

## ⚠️ Vulnerability Analysis
The vulnerability was caused by:

- Direct string concatenation in SQL queries  
- Lack of input sanitization  
- Absence of parameterized queries  

---

## 🔐 Security Fixes
The following security improvements were implemented:

- Prepared statements to prevent SQL Injection  
- CSRF protection using `csurf` middleware  

---

## 🧪 CSRF Testing
- Burp Suite was used to intercept requests  
- Requests without valid CSRF tokens were blocked successfully  

---

## 🔁 Retesting
After applying fixes:

- SQL Injection attacks were blocked  
- CSRF attacks were successfully prevented  
- Application security was significantly improved  

---

## 📸 Screenshots (Evidence Section)

Include the following screenshots in your report:

- Terminal showing installed tools (node, npm, sqlmap)  
- Login page (`localhost:3000`)  
- npm audit scan results  
- Nikto scan output  
- Burp Suite request interception  
- Database.js code  
- server.js before & after fix  
- CSRF implementation (`csurf` middleware)  

---

## 🎯 Conclusion
This lab demonstrated real-world web application vulnerabilities and their mitigation using secure coding practices:

- Parameterized queries  
- Input validation  
- CSRF protection  
- Security testing tools  

---

## 🚀 Outcome
Improved understanding of:

- Web application security  
- Ethical hacking techniques  
- Vulnerability assessment tools  
- Secure coding practices  

---