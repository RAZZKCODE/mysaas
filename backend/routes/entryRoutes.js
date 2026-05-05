const express = require('express');
const router = express.Router();
const authMiddleware = require('../middleware/authMiddleware');
const { getEntries, createEntry, updateEntry, deleteEntry } = require('../controllers/entryController');

router.use(authMiddleware);

router.route('/')
  .get(getEntries)
  .post(createEntry);

router.route('/:id')
  .put(updateEntry)
  .delete(deleteEntry);

module.exports = router;
