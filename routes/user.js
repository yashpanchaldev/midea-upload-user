import { Router } from "express";
import Auth from "../controller/user/userController.js";
const router = Router();

router.route("/add").post((req, res, next) => {
  const c = new Auth();
  return c.signup(req, res, next);
});

export default router;
