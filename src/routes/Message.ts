import express from 'express';
import controller from '../controllers/Message';
import { Schemas, ValidateJoi } from '../middleware/Joi';

const router = express.Router();

router.post('/', ValidateJoi(Schemas.message.create), controller.createMessage);
router.get('/', controller.readAll);

export = router;
