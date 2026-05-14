// packages
var cors = require('cors');
var express = require('express');
var fileUpload = require('express-fileupload');

// express stuff
var createError = require('http-errors');
var path = require('path');
var cookieParser = require('cookie-parser');
var logger = require('morgan');

// routers here
var indexRouter = require('./routes/index');
var songFileRouter = require('./routes/songFile');
var catalogRouter = require('./routes/catalog');
var uploadRouter = require('./routes/upload');

var app = express();

// view engine setup
app.set('views', path.join(__dirname, 'views'));
app.set('view engine', 'jade');

// express stuff idrk
app.use(logger('dev'));
app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use(cookieParser());
app.use(express.static(path.join(__dirname, 'public')));
// this one is telling it to use cors
app.use(cors());
// and fileupload
app.use(fileUpload());

//routers here again
app.use('/', indexRouter);
app.use('/songFile', songFileRouter);
app.use('/catalog', catalogRouter);
app.use('/upload', uploadRouter);

// catch 404 and forward to error handler
app.use(function (req, res, next) {
  next(createError(404));
});

// error handler
app.use(function (err, req, res, next) {
  // set locals, only providing error in development
  res.locals.message = err.message;
  res.locals.error = req.app.get('env') === 'development' ? err : {};

  // render the error page
  res.status(err.status || 500);
  res.render('error');
});

module.exports = app;
