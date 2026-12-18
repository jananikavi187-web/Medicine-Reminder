const router = require("express").Router();
const auth = require("../middleware/auth");
const controller = require("../controllers/medicineController");

router.use(auth);
router.get("/today", controller.getTodayMedicines);
router.route("/").get(controller.getMedicines).post(controller.createMedicine);
router.route("/:id").get(controller.getMedicine).put(controller.updateMedicine).delete(controller.deleteMedicine);
router.patch("/:id/taken", controller.markTaken);
module.exports = router;
