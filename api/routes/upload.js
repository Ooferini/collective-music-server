var express = require('express');
const path = require('path');

var jsmediatags = require('jsmediatags');

var router = express.Router();

const filename =
  '/Users/josefdunlap/School/Spring-26/senior-project/prototype/api/public/catalog.json';
const fs = require('fs');

var songNameArr = [];
var album, artist, formattedAlbum;

router.post('/', async (req, res) => {
  var songs = req.files.songs;
  var firstSongPath = `/Users/josefdunlap/School/Spring-26/senior-project/prototype/api/public/music/temp/0.mp3`;
  await songs[0].mv(firstSongPath).then(() => {
    console.log('firstSongUploaded');
  });
  new jsmediatags.Reader(firstSongPath)
    .setTagsToRead(['artist', 'album'])
    .read({
      onSuccess: function (tag) {
        formattedAlbum = toKebabCase(tag.tags.album);
        album = tag.tags.album;
        console.log(formattedAlbum);
        artist = tag.tags.artist;
        fs.mkdir(
          `/Users/josefdunlap/School/Spring-26/senior-project/prototype/api/public/music/josef/${formattedAlbum}`,
          { recursive: true },
          (err) => {
            if (err) throw err;
          },
        );
        fs.unlinkSync(firstSongPath);
        uploadSongs(songs);
      },
      onError: function (error) {
        console.log(':(', error.type, error.info);
      },
    });
});

const uploadSongs = async (songs) => {
  var trackNum = 0;
  for (const song of songs) {
    var path = `/Users/josefdunlap/School/Spring-26/senior-project/prototype/api/public/music/josef/${formattedAlbum}/${trackNum + 1}.mp3`;
    await song.mv(path).then(() => {
      new jsmediatags.Reader(path).setTagsToRead(['title']).read({
        onSuccess: function (tag) {
          songNameArr.push(tag.tags.title);
          console.log(
            'adding track ' +
              trackNum +
              '. ' +
              tag.tags.title +
              ' of ' +
              songs.length,
          );
          // if it's the final song
          if (trackNum > songs.length - 1) {
            // save data to catalog.json file
            var file_content = fs.readFileSync(filename);
            var data = JSON.parse(file_content);
            var newEntry = {
              uploader: 'josef',
              title: album,
              artist: artist,
              path: formattedAlbum,
              tracks: songNameArr,
            };
            console.log('new album: ' + newEntry);
            data.albums.push(newEntry);
            fs.writeFileSync(filename, JSON.stringify(data));
            songNameArr.length = 0;
          }
        },
        onError: function (error) {
          console.log(':(', error.type, error.info);
        },
      });
    });
    trackNum++;
  }
};

const toKebabCase = (string) =>
  string
    .replace(/([a-z])([A-Z])/g, '$1-$2')
    .replace(/[\s_]+/g, '-')
    .toLowerCase();

// const updateFile = (newName) => {
//   data.name = newName;
//   fs.writeFileSync(filename, JSON.stringify(data));
// };

module.exports = router;
