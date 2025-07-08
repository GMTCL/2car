const express = require('express');
const router = express.Router();
const GuestHotDealController = require('../../controllers/guest/HotDealController');

// Guest hot deal routes (no authentication required)
router.get('/', GuestHotDealController.getAll);
router.get('/:hot_deal_id', GuestHotDealController.getById);

module.exports = router; 