// submission-created.js
//
// Netlify invokes this function automatically on every form submission on
// the site (the "submission-created" event function). Netlify's own
// outgoing webhooks cannot send custom headers, so this relay forwards
// the submission payload, unchanged, to the Coverplane dev platform's
// enquiry endpoint with the shared-secret header that endpoint requires.
// The secret lives in the ENQUIRY_WEBHOOK_SECRET site environment
// variable — never in this file.

exports.handler = async (event) => {
  const secret = process.env.ENQUIRY_WEBHOOK_SECRET;
  if (!secret) {
    console.error("ENQUIRY_WEBHOOK_SECRET is not set; submission not relayed.");
    return { statusCode: 502, body: "Relay not configured" };
  }

  let response;
  try {
    response = await fetch(
      "https://dev.coverplane.com/api/platform/enquiries/inbound",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "X-Coverplane-Webhook-Secret": secret,
        },
        body: event.body,
      }
    );
  } catch (err) {
    console.error("Enquiry relay request failed:", err);
    return { statusCode: 502, body: "Relay request failed" };
  }

  console.log(
    "Enquiry relay: endpoint responded with status",
    response.status
  );
  if (!response.ok) {
    return {
      statusCode: 502,
      body: "Enquiry endpoint returned status " + response.status,
    };
  }
  return { statusCode: 200, body: "Submission relayed" };
};
