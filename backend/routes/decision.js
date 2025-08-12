const express = require('express');
const { generateDecision } = require('../controllers/decisionController');

const router = express.Router();

router.post('/generate-decision', generateDecision);

module.exports = router;