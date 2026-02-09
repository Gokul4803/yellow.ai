// Auth Logic for Yellow.ai Function Node

/**
 * Validates the OTP entered by the user against the generated OTP.
 * 
 * @param {string} userOtp - The OTP entered by the user.
 * @param {string} generatedOtp - The OTP returned by the triggerOTP API or generated internally.
 * @returns {object} - Status of verification to determine flow direction.
 */
function verifyOtp(userOtp, generatedOtp) {
  // Ensure we have values to compare
  if (!userOtp || !generatedOtp) {
    return {
      success: false,
      message: "Missing OTP information."
    };
  }

  // Convert to string and trim for safe comparison
  if (String(userOtp).trim() === String(generatedOtp).trim()) {
    return {
      success: true,
      message: "Authentication successful."
    };
  } else {
    return {
      success: false,
      message: "Invalid OTP. Please try again."
    };
  }
}

/**
 * Logic to handle "Change Number" intent.
 * This object can be used to reset context variables in a Variable Update node.
 */
const resetAuthVariables = {
    phone_number: null,
    dob: null,
    otp: null,
    isAuthenticated: false
};

// Exporting for use in Yellow.ai environment if needed (or copy paste logic)
// module.exports = { verifyOtp, resetAuthVariables };
