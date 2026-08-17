import express from 'express';
import { getHealth, getChatInfo } from '../controllers/chatController.js';

const router = express.Router();

router.get('/health', getHealth);
router.get('/chat/info', getChatInfo);

export default router;
