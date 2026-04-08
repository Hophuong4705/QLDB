import express from "express";
import generic from "../controllers/genericController.js";
import Contact from "../models/contacts.js";
import { verifyToken } from "../middlewares/authMiddleware.js";

import {
  groupCity,
  topGroup,
  searchPhone,
  noInteractionContacts,
  avgInteraction,
  statsByMonth
} from "../controllers/contactController.js";

const router = express.Router();

router.use(verifyToken);

router.get("/stats/city", groupCity);
router.get("/stats/top-group", topGroup);
router.get("/stats/duplicate-phone", searchPhone);
router.get("/stats/no-interaction", noInteractionContacts);
router.get("/stats/avg-interaction", avgInteraction);
router.get("/stats/by-month", statsByMonth);

router.get("/", generic.getAll(Contact, "group"));
router.get("/:id", generic.getOne(Contact, "group"));
router.post("/", generic.create(Contact));
router.put("/:id", generic.update(Contact));
router.delete("/:id", generic.delete(Contact));

export default router;