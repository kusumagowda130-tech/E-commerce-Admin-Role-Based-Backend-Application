const {
  addProduct,
  getAllProducts,
  getProduct,
  deleteProduct,
  editProduct,
} = require("../controller/productController");
const express = require("express");
const router = express.Router();

router.post("/add-product", addProduct);
router.get("/get-allProducts", getAllProducts);
router.get("/getProduct/:id", getProduct);
router.delete("/delete-product/:id", deleteProduct);
router.put("/update-product", editProduct);

module.exports = router;
