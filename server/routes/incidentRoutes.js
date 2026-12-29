import { Router } from "express";
import {
  getIncidents, getIncident, createIncident,
  updateIncident, deleteIncident, getStats,
} from "../controllers/incidentController.js";

const router = Router();

router.get("/stats", getStats); // must be above "/:id"
router.route("/").get(getIncidents).post(createIncident);
router.route("/:id").get(getIncident).patch(updateIncident).delete(deleteIncident);

export default router;