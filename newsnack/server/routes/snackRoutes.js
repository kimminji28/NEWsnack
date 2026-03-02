const router = require("express").Router();
const ctrl = require("../controllers/snackControllers");
const mid = require("../middleware/auth");

//전체조회
router.get("/", ctrl.list);

//건별조회
router.get("/:id", ctrl.detail);

//등록
router.post("/", ctrl.create);

//수정
router.patch("/:id", ctrl.update);

//삭제
router.delete("/:id", ctrl.remove);

module.exports = router;
