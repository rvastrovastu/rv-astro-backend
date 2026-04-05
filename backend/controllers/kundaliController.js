const astrologyAPI = require("../utils/astrologyAPI");

exports.generateKundali = async (req, res) => {
  const { date, time, lat, lng } = req.body;

  try {
    const kundali = await astrologyAPI.getKundali(date, time, lat, lng);
    res.json(kundali);
  } catch (err) {
    res.status(500).json({ error: "Failed to generate Kundali" });
  }
};