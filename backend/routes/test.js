const express = require('express');
const router = express.Router();

router.get('/', (req, res) => {
  res.json({
    message: 'API is working fine!',
    time: new Date().toISOString()
  });
});

module.exports = router;
