# Yellow Bank Agent: Setup Guide

## 1. Create Bot & Persona
1. Log in to **Yellow.ai**.
2. Create a new bot named **[Your Name] Yellow Bank Agent**.
3. Go to **Studio -> Prompts -> System Prompt**.
4. Copy the content from `system_prompt.md` and paste it there.

## 2. Configure Intents & Slots
1. Go to **Studio -> training -> Intents**.
2. Create intent: `view_loan_details`
   - **Training Phrases**: "I want to check my loan details", "Show me my loans", "Banking services".
3. Add **Slots** (Entities) to this intent:
   - `phone_number`: Type `phone` (Prompt: "Please enter your registered phone number.")
   - `dob`: Type `date` (Prompt: "Please provide your Date of Birth.")
   - `otp`: Type `number` (Prompt: "Please enter the OTP sent to your mobile.")

## 3. Build the Authentication Flow
1. **Trigger OTP**:
   - Use an **API Node** to call your Beeceptor `/triggerOTP`.
   - Store the response OTP in a variable (e.g., `generated_otp`).
2. **Collect User OTP**:
   - Prompt the user for OTP (if not already collected).
3. **Verify OTP**:
   - Use a **Function Node**.
   - Copy the `verifyOtp` function from `auth_logic.js`.
   - Pass user `otp` and `generated_otp` as arguments.
   - If valid -> Proceed to Loan Fetch.
   - If invalid -> Retry loop (max 3 tries).
4. **Change Number Logic**:
   - Add a Global Event or specific condition check for phrases like "Wrong number" or "Change number".
   - If triggered, use a **Variable Update Node** to set `phone_number` and `dob` to null, then redirect to start.

## 4. Loan Data & Projection
1. **Fetch Loans**:
   - On success auth, use **API Node** to call `/getLoanAccounts`.
   - Store response in `api_response`.
2. **Project Data**:
   - Use a **Function Node**.
   - Copy `projectLoanData` from `projection_logic.js`.
   - Pass `api_response` -> Output to `optimized_loan_list`.
   - This saves tokens by stripping unnecessary fields.

## 5. Dynamic Rich Media (DRM)
1. Add a **Return Rich Media Node** (or appropriate DRM node).
2. Configure it to use the `optimized_loan_list`.
3. Use the structure from `drm_rendering.json` to map the fields (`type`, `loanId`, `tenure`) to the card.

## 6. Loan Details View
1. When a user clicks "View Details" on a card, capturing the `loan_id` payload.
2. Trigger the `/loanDetails` API with this `loan_id`.
3. Display the detailed info (EMI, Interest Rate, etc.) in a text message or a new card.
