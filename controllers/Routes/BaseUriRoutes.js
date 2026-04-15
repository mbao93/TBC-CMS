'use strict';

const express = require('express');
const router = express.Router();
const bodyParser = require('body-parser');
const fs = require('fs');
const registerMiddleware = require('../../Middlewares/registerMiddleware'); // Import your registration middleware
const loginMiddleware = require('../../Middlewares/loginMiddleware');
const Authorization = require('../../Middlewares/authentication');
const resetpassword = require('../../Middlewares/resetpassword');
const resetpasswordAdmin = require('../../Middlewares/resetpasswordadmin');
const bcrypt = require('bcrypt');
const cors = require('cors');
const corsOptions = require('../../server');
const AccessMiddleware = (cors(corsOptions));
const jwt = require('jsonwebtoken');

const morgan = require('morgan');
const app = express();
app.use(morgan('dev'))

router.use((req, res, next) => {
  // Middleware logic here
  next();
});

router.use(bodyParser.json());

// DB Operations
const Db = require('../../db/dboperations');

// Models
const { GetAllUri, AddBaseUri } = require('../../models');

const { resolve } = require('path');


  // Delete Products
  router.route('/addbaseuri').post( async (request, response) => {
    try {
      let addBaseUri = { ...request.body };
      console.log('get data from dashboard: ', addBaseUri);
      let recordsets = await Db.AddBaseUri(addBaseUri);
      let resp = recordsets[0];
      console.log('DATA FROM DB : ', resp);
      return response.status(200).json({
          Message: [{ info: 'successfully' }],
          Status: 0,
          Data: resp,
          error: false,
      });
  } catch (err) {
      const errorMessage = err.message || 'An error occurred';
      return response.status(500).json({
          Message: errorMessage,
          Status: 1,
          Data: [],
          error: true,
      });
  }
  });


      //spGetAllAdverts
      router.route('/getalluris').get( async (request, response) => {
        try {
          let recordsets = await Db.GetAllUri();
          let resp = recordsets[0];
          console.log('DATA FROM DB : ', resp);
          return response.status(200).json({
              Message: [{ info: 'successfully' }],
              Status: 0,
              Data: resp,
              error: false,
          });
      } catch (err) {
          const errorMessage = err.message || 'An error occurred';
          return response.status(500).json({
              Message: errorMessage,
              Status: 1,
              Data: [],
              error: true,
          });
        }
      });

  module.exports = router;