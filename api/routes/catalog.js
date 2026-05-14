var express = require('express');
var router = express.Router();
const fs = require('fs');
const filename =
  '/Users/josefdunlap/School/Spring-26/senior-project/prototype/api/public/catalog.json';

router.get('/', async function (req, res, next) {
  const data = JSON.parse(await fs.promises.readFile(filename, 'utf8'));
  res.send(data);
});

module.exports = router;
