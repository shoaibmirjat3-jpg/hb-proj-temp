import { Router, type IRouter } from "express";
import healthRouter from "./health";
import authRouter from "./auth";
import quranRouter from "./quran";
import hadithsRouter from "./hadiths";
import duasRouter from "./duas";
import eventsRouter from "./events";
import donationsRouter from "./donations";

const router: IRouter = Router();

router.use(healthRouter);
router.use(authRouter);
router.use(quranRouter);
router.use(hadithsRouter);
router.use(duasRouter);
router.use(eventsRouter);
router.use(donationsRouter);

export default router;
