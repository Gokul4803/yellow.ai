# CSAT Flow Configuration

## Overview
Collect user feedback at the end of the interaction.

## Steps
1. **Create CSAT Workflow**:
   - Create a new flow named `customer_feedback`.
   - Add a **Question Node** (Quick Replies).
   - **Question**: "How would you rate your experience with Yellow Bank Agent today?"
   - **Options**: 
     - 🟢 Good
     - 🟡 Average
     - 🔴 Bad

2. **Triggering CSAT**:
   - In your Main Flow (Loan Details), after showing the final loan details, add a **Question Node** or **Quick Reply**.
   - **Text**: "Is there anything else I can help you with?"
   - **Options**: "No, I'm done", "Check another loan".
   - If user selects "No, I'm done" -> **Redirect** to `customer_feedback` flow.

3. **Handling Feedback**:
   - Store the user's selection in a database or log it.
   - **Response**: "Thank you for your feedback! Have a great day."
