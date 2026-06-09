# Week 4: Advanced Threat Detection & Web Security Enhancements

## Overview

This project demonstrates the implementation of advanced security measures for a web application using Node.js and Express.js. The goal is to improve API security, prevent common attacks, and monitor suspicious activities.

## Objectives

* Implement intrusion detection and monitoring.
* Secure API endpoints.
* Prevent brute-force attacks.
* Configure security headers.
* Enforce secure communication practices.

## Technologies Used

* Node.js
* Express.js
* Express Rate Limit
* Helmet
* CORS
* Dotenv
* Fail2Ban (Kali Linux)
* GitHub

## Features Implemented

### 1. Intrusion Detection & Monitoring

* Installed and configured Fail2Ban on Kali Linux.
* Enabled monitoring of suspicious login attempts.
* Configured automatic banning of repeated failed login attempts.

### 2. API Security Hardening

#### Rate Limiting

* Implemented using express-rate-limit.
* Restricts excessive requests.
* Helps prevent brute-force attacks.

#### CORS Configuration

* Configured Cross-Origin Resource Sharing (CORS).
* Allows requests only from trusted origins.

#### API Authentication

* Protected API routes using API Key authentication.
* Unauthorized users cannot access protected endpoints.

### 3. Security Headers

#### Helmet

* Added Helmet middleware to secure HTTP headers.

#### Content Security Policy (CSP)

* Restricts loading of unauthorized scripts and resources.

#### HTTP Strict Transport Security (HSTS)

* Forces browsers to use HTTPS connections.

## Project Structure

API-Security-Hardening/

├── middleware/

│   └── apiKey.js

├── ratelimiting.js

├── server.js

├── .env

├── package.json

├── package-lock.json

└── README.md

## Installation

Install dependencies:

```bash
npm install
```

Start the application:

```bash
node server.js
```

## Testing

### Home Route

```http
GET /
```

### Login Route

```http
GET /login
```

### Protected Route

```http
GET /api/users
```

Required Header:

```http
x-api-key: mySecretKey123
```

### Test API Key Authentication

```bash
curl -H "x-api-key: mySecretKey123" http://localhost:3000/api/users
```

### Test Security Headers

```bash
curl -I http://localhost:3000
```

### Verify Fail2Ban

```bash
sudo fail2ban-client status
```

```bash
sudo tail -f /var/log/fail2ban.log
```

## Results

The application successfully implements:

* Intrusion Detection & Monitoring
* Rate Limiting
* Secure CORS Configuration
* API Key Authentication
* Security Headers
* Content Security Policy (CSP)
* HSTS Protection

## Author

Internship Week 4 Security Enhancement Project
Fatima Arooj Satti
DHC-3321
