var express = require('express');
const path = require('path');
const fs = require('fs');

var router = express.Router();

const filename = './public/catalog.json';

router.post('/', function (req, res) {
  // delete the folder
  fs.rmSync(`./public/music/josef/${req.body.album.path}/`, {
    recursive: true,
    force: true,
  });

  // edit the json file
  var file_content = fs.readFileSync(filename);
  var data = JSON.parse(file_content);
  var pos = data.albums.indexOf(req.body.album);
  data.albums.splice(pos, 1);
  fs.writeFileSync(filename, JSON.stringify(data));
});

module.exports = router;
