const axios = require("axios");

exports.getKundali = async (date, time, lat, lng) => {
  // Using freeastrologyapi.com or your own
  const res = await axios.post("https://freeastrologyapi.com/kundali", {
    date, time, lat, lng
  });
  return res.data;
};