const express = require("express")
const router = express.Router();
const controller = require('../controllers/productController')

router.get('/', controller.getProducts);
router.get('/add', controller.getForm)
router.post('/add', controller.createProduct)
router.get("/edit/:id", controller.editForm)
router.post('/update/:id', controller.updateProduct)
router.get('/delete/:id', controller.deleteProduct)


module.exports = router;