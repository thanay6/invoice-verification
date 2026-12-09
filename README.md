# AI Invoice Verification System

An AI-powered invoice processing and verification application designed to help accounts teams automate invoice data extraction, identify potential errors, detect duplicate invoices, and support reliable human approval workflows.

The system allows users to upload invoices in PDF and image formats, extract structured invoice information using AI, validate the extracted data, and review potential issues before approving an invoice.

---

## 1. Project Overview

Accounts teams often process hundreds of supplier invoices manually. This process involves re-entering invoice details into payment systems, which can lead to incorrect entries, calculation errors, and duplicate payments.

The AI Invoice Verification System aims to simplify this process by combining AI-powered document extraction with rule-based verification and human review.

### Key Objectives

- Automate invoice data extraction.
- Reduce manual data entry.
- Identify potential duplicate invoices.
- Validate invoice totals and tax calculations.
- Highlight missing or low-confidence information.
- Provide a human verification and approval workflow.
- Maintain invoice processing history and audit records.

---

## 2. Technology Stack

| Component | Technology |
|---|---|
| Frontend | React.js |
| Frontend Build Tool | Vite |
| Programming Language | JavaScript |
| Backend | Node.js |
| Backend Framework | Express.js |
| Database | PostgreSQL |
| ORM | TypeORM |
| AI Integration | OpenAI API (planned) |
| Document Processing | PDF Parser / OCR |
| API Communication | REST API |
| Authentication | JWT |
| Version Control | Git & GitHub |

---

## 3. Project Architecture

The application follows a modular client-server architecture.

```text
ai-invoice-verification/
│
├── client/
│   ├── public/
│   ├── src/
│   │   ├── assets/
│   │   ├── App.jsx
│   │   ├── App.css
│   │   ├── index.css
│   │   └── main.jsx
│   │
│   ├── .env
│   ├── .env.example
│   ├── package.json
│   └── vite.config.js
│
├── server/
│   └── Backend implementation (planned)
│
├── .gitignore
└── README.md
```

### Architecture Responsibilities

**Client – React.js**

- User authentication.
- Invoice upload interface.
- Invoice document preview.
- Extracted invoice information display.
- Verification results and warnings.
- Human review and approval interface.

**Server – Node.js and Express.js**

- REST API development.
- Authentication and authorization.
- Invoice upload and file management.
- AI extraction orchestration.
- Invoice validation.
- Duplicate invoice detection.
- Database operations.
- Approval workflow and audit logging.

**Database – PostgreSQL**

- User management.
- Vendor management.
- Invoice records.
- Invoice line items.
- Extraction results.
- Validation results.
- Review history.
- Audit logs.

**AI Processing**

- Extract invoice information.
- Identify vendor and invoice details.
- Extract line items and tax information.
- Return structured JSON.
- Provide field-level extraction confidence where supported.

AI-generated data will be independently validated by backend business rules before being presented for approval.

---

## 4. Core Application Modules

| Module | Description |
|---|---|
| Authentication | User login and role-based access |
| Invoice Management | Upload and manage supplier invoices |
| AI Extraction | Extract structured data from invoice documents |
| Invoice Validation | Validate mandatory fields, dates and calculations |
| Duplicate Detection | Identify potential duplicate invoices |
| Human Review | Allow clerks to verify and correct extracted information |
| Approval Workflow | Approve, reject or flag invoices |
| Audit Management | Maintain invoice processing and user activity history |

---

## 5. Invoice Verification Workflow

```text
        Invoice Upload
              |
              v
      Document Processing
              |
              v
        AI Data Extraction
              |
              v
       Structured JSON Data
              |
              v
       Backend Validation
              |
       +------+------+
       |             |
       v             v
  Validation     Validation
    Passed         Failed
       |             |
       v             v
 Duplicate       Human Review
  Detection          |
       |             |
       +------+------+
              |
              v
       Risk Assessment
              |
              v
        Clerk Review
              |
       +------+------+
       |      |      |
       v      v      v
    Approve Reject Review
              Again
              |
              v
         Audit Log
```

The application does not automatically initiate payments. Final approval remains the responsibility of an authorized human user.

---

## 6. Installation and Setup

### Prerequisites

Install the following before starting:

- Node.js (LTS)
- npm
- PostgreSQL
- Git
- Visual Studio Code (recommended)

Verify the installations:

```bash
node -v
npm -v
git --version
```

### Step 1: Clone the Repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
```

Navigate into the project:

```bash
cd ai-invoice-verification
```

### Step 2: Frontend Setup

Navigate into the client directory:

```bash
cd client
```

Install dependencies:

```bash
npm install
```

Create the environment configuration file:

```env
VITE_PORT=5173
VITE_API_BASE_URL=http://localhost:5000/api/v1
```

Start the frontend:

```bash
npm run dev
```

The application will run at:

```text
http://localhost:5173
```

The frontend port is configurable through the `VITE_PORT` environment variable.

### Step 3: Backend Setup

Backend installation instructions will be added after the server implementation is completed.

Planned backend configuration:

```env
PORT=5000
NODE_ENV=development

DB_HOST=localhost
DB_PORT=5432
DB_NAME=invoice_verification
DB_USERNAME=postgres
DB_PASSWORD=your_password

JWT_SECRET=your_secret_key

OPENAI_API_KEY=your_api_key
```

Never commit actual environment files or API credentials to GitHub.

---

## 7. Environment Variables

### Frontend

| Variable | Description | Example |
|---|---|---|
| VITE_PORT | Frontend development port | 5173 |
| VITE_API_BASE_URL | Backend API base URL | http://localhost:5000/api/v1 |

### Backend (Planned)

| Variable | Description |
|---|---|
| PORT | Backend server port |
| NODE_ENV | Application environment |
| DB_HOST | PostgreSQL host |
| DB_PORT | PostgreSQL port |
| DB_NAME | Database name |
| DB_USERNAME | Database username |
| DB_PASSWORD | Database password |
| JWT_SECRET | JWT signing secret |
| OPENAI_API_KEY | AI provider API key |

---

## 8. Verification Rules

The application will use deterministic backend validation rules alongside AI extraction.

Planned verification checks:

1. Mandatory invoice fields must be available.
2. Invoice dates must be valid.
3. Line-item calculations must match the extracted values.
4. Subtotals, taxes and grand totals must be checked.
5. Duplicate invoice numbers must be checked against supplier records.
6. Low-confidence fields must be flagged for human review.
7. Unresolved validation issues must prevent automatic approval.

### Verification Statuses

| Status | Meaning |
|---|---|
| Verified | Automated checks passed |
| Needs Review | Human verification required |
| Potential Duplicate | Similar invoice already exists |
| Rejected | Invoice rejected by an authorized reviewer |

These statuses are subject to the council's final approval policies.

---

## 9. Security Considerations

- Store sensitive credentials only in backend environment variables.
- Validate uploaded file types and sizes.
- Use secure authentication and authorization.
- Restrict access to invoice documents.
- Validate all AI-generated extraction results.
- Maintain audit records for human corrections and approvals.
- Avoid exposing supplier documents or sensitive information through public URLs.
- Follow applicable data protection and document retention requirements.

---

## 10. Testing Strategy

The application will be tested using multiple invoice scenarios.

| Test Case | Scenario |
|---|---|
| TC01 | Standard digital PDF invoice |
| TC02 | Scanned PDF invoice |
| TC03 | Invoice with missing mandatory fields |
| TC04 | Invoice with incorrect calculations |
| TC05 | Duplicate invoice |
| TC06 | Blurry or low-quality invoice |
| TC07 | Invoice with multiple tax rates |

Actual extraction results, errors, corrections and verification methods will be documented in:

```text
documentation/VERIFICATION_LOG.md
```

---

## 11. Project Documentation

The following documentation will accompany the implementation:

```text
documentation/
│
├── ARCHITECTURE.md
├── QUESTIONS_AND_ASSUMPTIONS.md
└── VERIFICATION_LOG.md
```

- `ARCHITECTURE.md` – Application architecture and technical design.
- `QUESTIONS_AND_ASSUMPTIONS.md` – Questions for the council and assumptions made during development.
- `VERIFICATION_LOG.md` – Test invoices, extraction results and verification findings.

---

## 12. Current Development Status

| Component | Status |
|---|---|
| Repository initialization | Completed |
| React + Vite setup | Completed |
| Frontend environment configuration | Completed |
| Configurable frontend port | Completed |
| Frontend component architecture | Pending |
| Backend Express setup | Pending |
| PostgreSQL and TypeORM integration | Pending |
| AI invoice extraction | Pending |
| Invoice validation engine | Pending |
| Duplicate detection | Pending |
| Human review workflow | Pending |
| Testing and verification | Pending |
| Deployment | Pending |

---

## 13. Future Enhancements

- Multiple AI provider support.
- Advanced duplicate detection.
- Supplier master data integration.
- Payment system integration.
- Invoice analytics and reporting.
- Document storage integration.
- Automated notifications.
- Multi-user approval workflows.

---

## 14. Important Design Principle

**AI assists with extraction; deterministic business rules handle verification; humans make the final approval decision.**

The system is designed to improve invoice processing accuracy while maintaining transparency, traceability and human control.

---

## License

This project is developed as part of a technical assignment for an AI-powered invoice verification system.