// This version uses an environment variable for the target URL.

exports.handler = async function(event, context) {
  // Get the target URL from the environment variable named TARGET_URL.
  // If it's not set, it will default to Google as a fallback.
  const targetUrl = process.env.TARGET_URL || "[https://www.google.com](https://www.google.com)";

  return {
    statusCode: 301,
    headers: {
      "Location": targetUrl,
    },
  };
};
