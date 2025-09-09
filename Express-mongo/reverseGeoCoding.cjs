const axios = require('axios');

async function getFirstAddress(lat, lon, accessKey) {
  const url = `https://api.positionstack.com/v1/reverse`;
  try {
    const response = await axios.get(url, {
      params: {
        access_key: accessKey,
        query: `${lat},${lon}`,
        limit: 1
      }
    });

    const data = response.data;
    if (data && data.data && data.data.length > 0) {
      return data.data[0].label;
    } else {
      throw new Error('No address found.');
    }
  } catch (err) {
    console.error('Error fetching address:', err);
    throw err;
  }
}

// Example usage (replace 'YOUR_ACCESS_KEY' with your real key):
// getFirstAddress(6.6778, 3.1654, 'YOUR_ACCESS_KEY')
//   .then(address => console.log(address))
//   .catch(console.error);
