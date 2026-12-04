import { CONFIG } from '../config';

const SCRIPT_URL = CONFIG.GOOGLE_SHEETS_SCRIPT_URL;

/**
 * Internal helper – sends a POST request to the Google Apps Script Web App.
 * @param {Object} payload - JSON payload to send.
 * @returns {Promise<Object>} Parsed JSON response from the script.
 */
async function postToScript(payload) {
  if (!SCRIPT_URL) {
    console.warn(
      'Google Sheets Script URL is not configured in src/config.js. ' +
      'Simulating successful local submission.'
    );
    await new Promise((resolve) => setTimeout(resolve, 1000));
    console.log('Google Sheets Response (mock):', { success: true, message: 'Mock submission successful.' });
    return { success: true, message: 'Mock submission successful.' };
  }

  const response = await fetch(SCRIPT_URL, {
    method: 'POST',
    mode: 'cors',
    headers: {
      'Content-Type': 'text/plain;charset=utf-8',
    },
    body: JSON.stringify(payload),
  });

  if (!response.ok) {
    throw new Error(`HTTP error! Status: ${response.status}`);
  }

  const data = await response.json();
  console.log('Google Sheets Response:', data);
  return data;
}

// ─────────────────────────────────────────────
//  MEMBERSHIP FORM
// ─────────────────────────────────────────────

/**
 * Submits the Membership Registration form data to the "Membership Details" sheet.
 * @param {Object} formData - Fields: name, email, phone, year, branch, registerNumber, interests[].
 * @returns {Promise<Object>}
 */
export async function submitMembershipForm(formData) {
  // Validation
  if (!formData.registerNumber?.trim()) throw new Error('Register Number is required.');
  if (!formData.name?.trim())           throw new Error('Full Name is required.');
  if (!formData.branch?.trim())         throw new Error('Department is required.');
  if (!formData.year?.trim())           throw new Error('Year of Study is required.');
  if (!formData.email?.trim())          throw new Error('Email Address is required.');
  if (!formData.phone?.trim())          throw new Error('Phone Number is required.');

  const payload = {
    formType: 'membership',
    timestamp: new Date().toISOString(),
    registerNumber: formData.registerNumber.trim(),
    name: formData.name.trim(),
    department: formData.branch.trim(),
    year: formData.year.trim(),
    email: formData.email.trim(),
    phone: formData.phone.trim(),
    interests: Array.isArray(formData.interests) ? formData.interests.join(', ') : '',
  };

  console.log('Submitting Membership Form:', payload);

  try {
    return await postToScript(payload);
  } catch (error) {
    console.error('Google Sheets Error:', error);
    throw new Error('Network error. Failed to connect to Google Sheets Service.', { cause: error });
  }
}

// ─────────────────────────────────────────────
//  CONTACT FORM
// ─────────────────────────────────────────────

/**
 * Submits the Contact form data to the "Contact Details" sheet.
 * @param {Object} formData - Fields: name, email, subject (optional), message.
 * @returns {Promise<Object>}
 */
export async function submitContactForm(formData) {
  // Validation
  if (!formData.name?.trim())    throw new Error('Name is required.');
  if (!formData.email?.trim())   throw new Error('Email Address is required.');
  if (!formData.message?.trim()) throw new Error('Message is required.');

  const payload = {
    formType: 'contact',
    timestamp: new Date().toISOString(),
    name: formData.name.trim(),
    email: formData.email.trim(),
    subject: formData.subject?.trim() || '',
    message: formData.message.trim(),
  };

  console.log('Submitting Contact Form:', payload);

  try {
    return await postToScript(payload);
  } catch (error) {
    console.error('Google Sheets Error:', error);
    throw new Error('Network error. Failed to connect to Google Sheets Service.', { cause: error });
  }
}
