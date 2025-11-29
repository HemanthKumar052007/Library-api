const express = require('express');
const router = express.Router();
const {
  createBook,
  getBookById,
  updateBook,
  deleteBook,
  listBooks,
  borrowBook,
  returnBook
} = require('../controllers/libraryController'); 

const { authenticate } = require('../middleware/auth');
const { authorizeRoles } = require('../middleware/role');


router.get('/', authenticate, listBooks);
router.get('/:id', authenticate, getBookById);

router.post('/', authenticate, authorizeRoles('Admin'), createBook);
router.put('/:id', authenticate, authorizeRoles('Admin'), updateBook);
router.delete('/:id', authenticate, authorizeRoles('Admin'), deleteBook);


router.post('/:id/borrow', authenticate, authorizeRoles('Member', 'Admin'), borrowBook);
router.post('/:id/return', authenticate, authorizeRoles('Member', 'Admin'), returnBook);

module.exports = router;