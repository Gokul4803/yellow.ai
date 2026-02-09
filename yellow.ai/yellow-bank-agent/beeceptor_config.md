# Beeceptor Mock API Configuration

Go to [Beeceptor](https://beeceptor.com/) and create a new endpoint (e.g., `yellow-bank-api`).

## 1. POST /triggerOTP
- **Method:** POST
- **Path:** `/triggerOTP`
- **Response Body:**
```json
{
  "status": "success",
  "otp": "1234",
  "message": "OTP sent successfully"
}
```
*Note: The platform logic will compare the user's input against the value returned here (or a fixed value if you prefer).*

## 2. GET /getLoanAccounts
- **Method:** GET
- **Path:** `/getLoanAccounts`
- **Response Body:**
```json
{
  "status": "success",
  "data": [
    {
      "account_id": "L-98721",
      "loan_category_display": "Home Loan",
      "active_tenure_months": 180,
      "interest_rate": 8.5,
      "outstanding_balance": 2500000,
      "next_emi_date": "2023-11-05",
      "bank_branch_id": "YB-MUM-01",
      "internal_code": "SEC-9921"
    },
    {
      "account_id": "L-45213",
      "loan_category_display": "Car Loan",
      "active_tenure_months": 60,
      "interest_rate": 9.2,
      "outstanding_balance": 500000,
      "next_emi_date": "2023-11-10",
      "bank_branch_id": "YB-DEL-02",
      "internal_code": "SEC-3342"
    }
  ]
}
```

## 3. GET /loanDetails
- **Method:** GET
- **Path:** `/loanDetails`
- **Response Body:**
```json
{
  "status": "success",
  "loan_id": "L-98721",
  "details": {
    "type": "Home Loan",
    "tenure": "15 Years",
    "interest_rate": "8.5%",
    "emi_amount": 25000,
    "disbursed_amount": 3000000,
    "disbursal_date": "2020-01-15",
    "next_payment_due": "2023-11-05"
  }
}
```
