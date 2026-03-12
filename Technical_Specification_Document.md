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

---

## 9. BUSINESS LOGIC & CALCULATION RULES

### 9.1 Bill Calculation Formula

**Complete Formula:**
```
TOTAL_BILL = 
  (ELECTRICITY_AMOUNT) +
  (WATER_AMOUNT) +
  (ROOM_RENT_AMOUNT) +
  (INTERNET_AMOUNT) +
  (TRASH_AMOUNT) +
  (PARKING_AMOUNT) +
  (SUM of ADDITIONAL_CHARGES) -
  (DISCOUNT_AMOUNT)
```

### 9.2 Component Calculations

#### 9.2.1 Electricity Amount
```
ELECTRICITY_USAGE = CURRENT_READING - PREVIOUS_READING

IF tier_pricing == FALSE:
  ELECTRICITY_AMOUNT = ELECTRICITY_USAGE × ELECTRICITY_RATE

IF tier_pricing == TRUE:
  ELECTRICITY_AMOUNT = 0
  FOR each tier in tiers:
    usage_in_tier = min(ELECTRICITY_USAGE, tier.to) - max(0, tier.from - accumulated_usage)
    ELECTRICITY_AMOUNT += usage_in_tier × tier.rate
    accumulated_usage += usage_in_tier
```

**Example (Tiered):**
- Usage: 150 kWh
- Tier 1 (0-50): 50 × 1800 = 90,000 VND
- Tier 2 (51-100): 50 × 2100 = 105,000 VND
- Tier 3 (101-150): 50 × 2500 = 125,000 VND
- **Total: 320,000 VND**

#### 9.2.2 Water Amount
```
WATER_USAGE = CURRENT_READING - PREVIOUS_READING
WATER_AMOUNT = WATER_USAGE × WATER_RATE
```

**Example:**
- Usage: 12 m³
- Rate: 15,000 VND/m³
- **Amount: 180,000 VND**

#### 9.2.3 Room Rent Amount
```
IF tenant_type == 'RENTER':
  ROOM_RENT_MULTIPLIER = 1
ELSE IF tenant_type == 'OWNER':
  ROOM_RENT_MULTIPLIER = 0

ROOM_RENT_AMOUNT = APARTMENT_BASE_RENT × ROOM_RENT_MULTIPLIER
```

**Example:**
- Base Rent: 5,000,000 VND
- Tenant Type: RENTER
- **Amount: 5,000,000 VND**

- Tenant Type: OWNER
- **Amount: 0 VND**

#### 9.2.4 Fixed Services (Internet, Trash)
```
INTERNET_AMOUNT = INTERNET_FLAT_RATE (from service_pricing)
TRASH_AMOUNT = TRASH_FLAT_RATE (from service_pricing)
```

#### 9.2.5 Parking Amount
```
PARKING_AMOUNT = 0
FOR each vehicle in tenant.vehicles WHERE status='ACTIVE':
  rate = GET parking_pricing WHERE vehicle_type = vehicle.vehicle_type
  PARKING_AMOUNT += rate
```

**Example:**
- 1 Motorcycle: 50,000 VND
- 1 Car: 200,000 VND
- **Total: 250,000 VND**

#### 9.2.6 Additional Charges
```
ADDITIONAL_CHARGES_TOTAL = SUM(bill_additional_charges.amount)
```

### 9.3 Payment Processing Logic

#### 9.3.1 Payment Application
```
WHEN payment received:
  1. Validate payment amount > 0
  2. Validate bill exists and not VOIDED
  3. Calculate remaining = bill.remaining_amount
  
  IF payment_amount >= remaining:
    # Full payment
    bill.paid_amount += remaining
    bill.remaining_amount = 0
    bill.status = 'PAID'
    payment.status = 'COMPLETED'
    
    # Refund excess if any
    IF payment_amount > remaining:
      excess = payment_amount - remaining
      CREATE refund_record(excess)
  
  ELSE:
    # Partial payment
    bill.paid_amount += payment_amount
    bill.remaining_amount -= payment_amount
    bill.status = 'PARTIALLY_PAID'
    payment.status = 'COMPLETED'
  
  4. Update payment.paid_at = NOW()
  5. Send confirmation notification
  6. Log transaction in audit_logs
```

#### 9.3.2 Overdue Bill Detection
```
SCHEDULED TASK (daily at 00:00):
  FOR each bill WHERE status IN ('UNPAID', 'PARTIALLY_PAID'):
    IF bill.due_date < CURRENT_DATE:
      bill.status = 'OVERDUE'
      
      # Create late penalty (optional)
      IF late_penalty_enabled:
        days_overdue = CURRENT_DATE - bill.due_date
        penalty_rate = GET late_penalty_config
        penalty_amount = CALCULATE penalty based on config
        
        CREATE bill_additional_charge(
          bill_id = bill.bill_id,
          title = "Late Payment Penalty",
          amount = penalty_amount
        )
        
        UPDATE bill.total_amount += penalty_amount
        UPDATE bill.remaining_amount += penalty_amount
      
      # Send reminder notification
      SEND notification to tenant
```

### 9.4 Debt Management Logic

#### 9.4.1 Auto-Debt Creation from Overdue Bills

#### 9.4.2 Debt Payment Allocation
```
WHEN debt payment received:
  1. Validate debt exists and status != 'PAID'
  2. debt.paid_amount += payment_amount
  3. debt.remaining_amount -= payment_amount
  
  IF debt.remaining_amount <= 0:
    debt.status = 'PAID'
  ELSE IF debt.paid_amount > 0:
    debt.status = 'PARTIALLY_PAID'
  
  4. CREATE debt_payment record
  5. IF debt linked to bill:
      UPDATE bill payment accordingly
```

---

### 10. UI/UX Guidelines

**Colors:**
- Primary: Blue (#1976D2)
- Success: Green (#4CAF50)
- Warning: Orange (#FF9800)
- Error: Red (#F44336)
- Info: Light Blue (#03A9F4)

**Status Indicators:**
- UNPAID: Red badge
- PARTIALLY_PAID: Orange badge
- PAID: Green badge
- OVERDUE: Red badge with blink animation

**Responsive Design:**
- Mobile-first approach
- Breakpoints: 320px, 768px, 1024px, 1440px
- Hamburger menu for mobile
- Collapsible sidebar for tablet

**Accessibility:**
- WCAG 2.1 AA compliance
- Keyboard navigation
- Screen reader support
- High contrast mode
- Font size adjustable

**Loading States:**
- Skeleton loaders for tables
- Spinner for button actions
- Progress bar for file uploads

**Notifications:**
- Toast messages (3 sec auto-dismiss)
- Success: Green with checkmark
- Error: Red with X
- Warning: Orange with exclamation
- Info: Blue with info icon

---

## 11. NON-FUNCTIONAL REQUIREMENTS

### 11.1 Performance

**11.1.1 Response Time**
- API response time: < 500ms (95th percentile)
- Page load time: < 2 seconds
- Bill generation: < 5 seconds per bill
- Report generation: < 30 seconds for monthly reports

**11.1.2 Throughput**
- Support 1000 concurrent users
- Process 100 bill generations per minute
- Handle 50 payments per minute

**11.1.3 Database Performance**
- Query execution: < 100ms (95th percentile)
- Index all foreign keys and frequently queried fields
- Query optimization and caching

**11.1.4 Caching Strategy**
- Redis for session data
- Cache service pricing (invalidate on update)
- Cache apartment details
- CDN for static assets

### 11.2 Scalability

**11.2.1 Horizontal Scaling**
- Stateless API servers (scale behind load balancer)
- Database read replicas
- Message queue for async tasks

**11.2.2 Auto-scaling**
- Scale based on CPU/Memory metrics
- Min 2 instances, max 10 instances
- Scale up threshold: 70% CPU for 5 min
- Scale down threshold: 30% CPU for 10 min

### 11.3 Availability

**11.3.1 Uptime**
- Target: 99.9% uptime (< 8.76 hours downtime/year)
- Scheduled maintenance: Monthly, 2-hour window (off-peak)
- Notification 48 hours before maintenance

**11.3.2 High Availability**
- Multi-AZ deployment
- Load balancer with health checks
- Database failover (< 1 min)
- Automatic recovery

### 11.4 Reliability

**11.4.1 Backup & Recovery**
- Database backup: Daily (automated)
- Backup retention: 30 days
- Point-in-time recovery: Last 7 days
- Disaster recovery plan
- Recovery Time Objective (RTO): 4 hours
- Recovery Point Objective (RPO): 1 hour

**11.4.2 Data Integrity**
- ACID transactions
- Foreign key constraints
- Data validation at multiple layers
- Checksum verification for file uploads

### 11.5 Maintainability

**11.5.1 Code Quality**
- Code coverage: > 80%
- Linting and formatting (automated)
- Code review required for all PRs
- Documentation for all public APIs

**11.5.2 Logging & Monitoring**
- Application logs (INFO, WARN, ERROR levels)
- Performance monitoring (APM)
- Health check endpoints
- Alerting for critical issues

### 11.6 Usability

**11.6.1 User Experience**
- Intuitive navigation
- Consistent UI/UX across platform
- Help tooltips and documentation
- Error messages: Clear and actionable

**11.6.2 Internationalization**
- Support Vietnamese and English
- Currency: VND
- Date format: DD/MM/YYYY
- Number format: 1.234.567,89

**11.6.3 Browser Support**
- Chrome (latest 2 versions)
- Firefox (latest 2 versions)
- Safari (latest 2 versions)
- Edge (latest 2 versions)

### 11.7 Compatibility

**11.7.1 Mobile Support**
- Responsive design (mobile-first)
- Touch-friendly UI
- Mobile app (optional future enhancement)

**11.7.2 API Versioning**
- Semantic versioning
- Backward compatibility for 2 versions
- Deprecation notice: 6 months before removal

---

## 11. DATA FLOW DIAGRAMS

**Notes for Development Team:**

This document provides a complete specification for the Duc Tran Apartment Management System. All developers, testers, and team members should thoroughly review this document before starting work.

**Key Points:**
- Follow security guidelines strictly (placeholders for secrets)
- Implement proper error handling and validation
- Write comprehensive tests (aim for 80%+ coverage)
- Document all code clearly
- Follow coding standards and best practices
- Regular code reviews required
- No shortcuts on security or data protection

**Questions or Clarifications:**
Contact the Senior System Analyst or Product Owner for any ambiguities in this specification.

**Happy Coding! 🚀**
