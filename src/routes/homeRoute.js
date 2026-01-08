const router = require("express").Router();

const auth = require("../middlewares/authMiddleware");
const role = require("../middlewares/roleMiddleware");

const {
  createHome,
  getHome,
  updateHome,
  deleteHome,
} = require("../controllers/homeController");

router.get("/home", getHome);
router.post("/home", auth, role(["admin"]), createHome);
router.put("/home/:id", auth, role(["admin"]), updateHome);
router.delete("/home/:id", auth, role(["admin"]), deleteHome);

module.exports = router;
