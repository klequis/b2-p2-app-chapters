import express from 'express';
import { getData } from '../db/index.js';

const router = express.Router();

/* GET users listing. */
router.get('/', async function(req, res, next) {
  // res.json({users: 'respond with a resource'});
  const users = await getData('users', 'data');
  res.json({users});

});

export default router;
