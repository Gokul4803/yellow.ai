// Projection Logic for Token Optimization

/**
 * Transforms the large /getLoanAccounts response into a minimal format for the LLM.
 * This significantly reduces token usage by removing unnecessary metadata.
 * 
 * @param {object} apiResponse - The full JSON response from the API.
 * @returns {Array} - Array of simplified loan objects.
 */
function projectLoanData(apiResponse) {
    // Safety check for valid response structure
    if (!apiResponse || !apiResponse.data || !Array.isArray(apiResponse.data)) {
        return [];
    }

    // Map only the essential fields needed for the UI cards
    const optimizedData = apiResponse.data.map(loan => ({
        loanId: loan.account_id,
        type: loan.loan_category_display,
        tenure: `${loan.active_tenure_months} months`
    }));

    // This concise array is what we send to the LLM context
    return optimizedData;
}
