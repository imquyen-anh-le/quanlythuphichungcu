# TECHNICAL SPECIFICATION DOCUMENT - DUC TRAN APARTMENT MANAGEMENT SYSTEM

**Version:** 1.0 (Simplified)  
**Date:** February 8, 2026  
**Document Owner:** Senior System Analyst  

---

## TABLE OF CONTENTS

1. [Executive Summary](#1-executive-summary)
2. [System Overview](#2-system-overview)
3. [User Roles & Permissions](#3-user-roles--permissions)
4. [Functional Requirements](#4-functional-requirements)
5. [Database Schema Design](#5-database-schema-design)
6. [Business Logic & Calculation Rules](#6-business-logic--calculation-rules)
7. [Data Flow Diagrams](#7-data-flow-diagrams)
8. [Conclusion](#8-conclusion)

---

## 1. EXECUTIVE SUMMARY

### 1.1 Project Purpose
Develop an Apartment Management System to automate billing, payment tracking, and tenant management for Duc Tran residential properties.

### 1.2 Key Stakeholders
- **Tenants:** Apartment renters
- **Administrators:** Property management staff

### 1.3 Success Criteria
- Automated monthly bill generation
- Manual payment recording
- Basic debt tracking
- Simple reporting

---

## 2. SYSTEM OVERVIEW

### 2.1 System Architecture
```
Architecture: 3-Tier Web Application
- Presentation Layer: Web-based UI (Vanilla JS/CSS)
- Business Logic Layer: RESTful API (C# ASP.NET Core)
- Data Layer: SQL Server Database
```

### 2.2 Technology Stack
- **Backend:** C# ASP.NET Core, Dapper ORM
- **Frontend:** Vanilla JavaScript, HTML, CSS
- **Database:** SQL Server
- **Authentication:** JWT

---

## 3. USER ROLES & PERMISSIONS

### 3.1 TENANT Role
**Permissions:**
- View own bills
- Make payment requests (manual)
- Create complaints
- View profile

### 3.2 ADMIN Role
**Permissions:**
- Manage tenants
- Generate bills
- Manage pricing
- View reports

---

## 4. FUNCTIONAL REQUIREMENTS

### FR-T-001: View Monthly Bill
**Description:** Tenant views current month bill.

**Input:** Tenant ID, Month
**Output:** Bill details (JSON format with breakdown)

### FR-T-002: Make Payment Request
**Description:** Tenant submits manual payment request.

**Input:** Bill ID, Amount, Payment method, Proof
**Output:** Payment record confirmation

### FR-A-001: Generate Monthly Bills
**Description:** Admin generates bills for all tenants.

**Input:** Billing month, Meter readings
**Output:** Bill records for all tenants

### FR-A-002: Manage Tenants
**Description:** Admin adds/updates tenant information.

**Input:** Tenant details (name, apartment, contact)
**Output:** Tenant record

---

## 5. DATABASE SCHEMA DESIGN

### 5.1 Core Tables

#### 5.1.1 users
```sql
CREATE TABLE users (
    user_id NVARCHAR(50) PRIMARY KEY,
    username NVARCHAR(100) UNIQUE NOT NULL,
    password_hash NVARCHAR(255) NOT NULL,
    role NVARCHAR(20) CHECK (role IN ('TENANT', 'ADMIN')),
    created_at DATETIME2 DEFAULT GETUTCDATE()
);
```

#### 5.1.2 tenants
```sql
CREATE TABLE tenants (
    tenant_id NVARCHAR(50) PRIMARY KEY,
    user_id NVARCHAR(50),
    full_name NVARCHAR(255) NOT NULL,
    phone NVARCHAR(20),
    email NVARCHAR(255),
    apartment_id NVARCHAR(50),
    status NVARCHAR(20) DEFAULT 'ACTIVE' CHECK (status IN ('ACTIVE', 'INACTIVE')),
    created_at DATETIME2 DEFAULT GETUTCDATE(),
    FOREIGN KEY (user_id) REFERENCES users(user_id),
    FOREIGN KEY (apartment_id) REFERENCES apartments(apartment_id)
);
```

#### 5.1.3 apartments
```sql
CREATE TABLE apartments (
    apartment_id NVARCHAR(50) PRIMARY KEY,
    apartment_number NVARCHAR(20) NOT NULL,
    floor INT,
    base_rent DECIMAL(15, 2) NOT NULL,
    status NVARCHAR(20) DEFAULT 'VACANT' CHECK (status IN ('OCCUPIED', 'VACANT')),
    created_at DATETIME2 DEFAULT GETUTCDATE()
);
```

#### 5.1.4 bills
```sql
CREATE TABLE bills (
    bill_id NVARCHAR(50) PRIMARY KEY,
    tenant_id NVARCHAR(50) NOT NULL,
    apartment_id NVARCHAR(50) NOT NULL,
    billing_month NVARCHAR(7) NOT NULL,
    due_date DATE NOT NULL,
    electricity_amount DECIMAL(15, 2),
    water_amount DECIMAL(15, 2),
    room_rent_amount DECIMAL(15, 2),
    internet_amount DECIMAL(15, 2),
    parking_amount DECIMAL(15, 2),
    total_amount DECIMAL(15, 2) NOT NULL,
    paid_amount DECIMAL(15, 2) DEFAULT 0,
    status NVARCHAR(20) DEFAULT 'UNPAID' CHECK (status IN ('UNPAID', 'PAID', 'PARTIALLY_PAID')),
    created_at DATETIME2 DEFAULT GETUTCDATE(),
    FOREIGN KEY (tenant_id) REFERENCES tenants(tenant_id),
    FOREIGN KEY (apartment_id) REFERENCES apartments(apartment_id)
);
```

#### 5.1.5 payments
```sql
CREATE TABLE payments (
    payment_id NVARCHAR(50) PRIMARY KEY,
    bill_id NVARCHAR(50) NOT NULL,
    tenant_id NVARCHAR(50) NOT NULL,
    amount DECIMAL(15, 2) NOT NULL,
    payment_method NVARCHAR(20) CHECK (payment_method IN ('BANK_TRANSFER', 'CASH')),
    payment_date DATETIME2 DEFAULT GETUTCDATE(),
    notes NVARCHAR(MAX),
    FOREIGN KEY (bill_id) REFERENCES bills(bill_id),
    FOREIGN KEY (tenant_id) REFERENCES tenants(tenant_id)
);
```

#### 5.1.6 debts
```sql
CREATE TABLE debts (
    debt_id NVARCHAR(50) PRIMARY KEY,
    tenant_id NVARCHAR(50) NOT NULL,
    bill_id NVARCHAR(50),
    amount DECIMAL(15, 2) NOT NULL,
    status NVARCHAR(20) DEFAULT 'OUTSTANDING' CHECK (status IN ('OUTSTANDING', 'PAID')),
    created_at DATETIME2 DEFAULT GETUTCDATE(),
    FOREIGN KEY (tenant_id) REFERENCES tenants(tenant_id),
    FOREIGN KEY (bill_id) REFERENCES bills(bill_id)
);
```

---

## 6. BUSINESS LOGIC & CALCULATION RULES

### 6.1 Bill Calculation Formula
```
TOTAL_BILL = ELECTRICITY_AMOUNT + WATER_AMOUNT + ROOM_RENT + INTERNET + PARKING
```

**Electricity Calculation:**
- Usage = Current Reading - Previous Reading
- Amount = Usage × Rate (per kWh)

**Water Calculation:**
- Usage = Current Reading - Previous Reading  
- Amount = Usage × Rate (per m³)

**Room Rent:** Base rent amount (fixed or with multiplier)

---

## 7. DATA FLOW DIAGRAMS

### 7.1 System Inputs
- **Tenant Data:** Name, contact, apartment assignment
- **Meter Readings:** Electricity and water consumption
- **Payment Information:** Amount, method, proof documents
- **Pricing Data:** Service rates, rent amounts

### 7.2 System Outputs
- **Bills:** Monthly statements with detailed breakdown
- **Payment Confirmations:** Receipt of payment records
- **Reports:** Revenue summaries, debt lists
- **Notifications:** Bill due reminders, payment confirmations

### 7.3 Data Flow
1. Admin inputs tenant and apartment data
2. System generates monthly bills based on meter readings and pricing
3. Tenant views bill and submits payment request
4. Admin records payment and updates bill status
5. System tracks debts and generates reports

---

## 8. CONCLUSION

This simplified specification provides the core requirements for the Duc Tran Apartment Management System. The system focuses on essential billing and payment functions with a clean, maintainable architecture suitable for university-level implementation.

**Key Deliverables:**
- Web application with tenant and admin interfaces
- SQL Server database with core tables
- Basic reporting functionality
- Manual payment processing workflow

**Next Steps:**
- Begin implementation with user authentication
- Develop bill generation logic
- Create responsive web interfaces
- Implement payment recording system