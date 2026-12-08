const express = require("express");
const router = express.Router();

const {
    create,
    getAll,
    update,
    remove,
    getOne,
    search,
    stats,filter
} = require("../controllers/student.controller");

const authMiddleware = require("../middleware/auth.middleware");
const authorizeRoles = require("../middleware/role.middleware");

router.post("/", authMiddleware, authorizeRoles("ADMIN"), create);
router.get("/stats", authMiddleware, authorizeRoles("ADMIN"), stats);
router.get("/", authMiddleware, getAll);
router.get("/search",authMiddleware,search);
router.get("/filter", authMiddleware, filter);
router.get("/:id", authMiddleware, getOne);
router.put("/:id", authMiddleware, authorizeRoles("ADMIN"), update);
router.delete("/:id", authMiddleware, authorizeRoles("ADMIN"), remove);

module.exports = router;