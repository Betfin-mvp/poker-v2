const express = require('express');
const router = express.Router();

router.get('/free', validateToken, handleFreeChipsRequest);

module.exports = router;
