import express from 'express';

const router = express.Router();

router.get('/', function(req, res, next) {
  res.json({home: 'Welscome to the Home Page!'});
});

export default router;
