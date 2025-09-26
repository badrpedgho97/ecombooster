// This is the serverless function that will handle the redirect.

exports.handler = async function(event, context) {
  // Define the website you want to redirect to.
  // IMPORTANT: For a more flexible setup, see the optional "Environment Variable" step later.
  const targetUrl = "[https://www.ecomboost.space/?github](https://www.ecomboost.space/?github)";

  return {
    statusCode: 301, // 301 for permanent redirect
    headers: {
      "Location": targetUrl,
    },
  };
};
