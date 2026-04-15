'use strict';

const  config = {
  user:  `${process.env.DB_USER}`, // sql user
  password:  `${process.env.PASSWORD}`, //sql user password
  server:  `${process.env.SERVER}`, // if it does not work try- localhost
  database:  `${process.env.DB_NAME}`,
  options: {
    trustedconnection:  true,
    enableArithAbort:  true,
    instancename: `${process.env.INSTANCENAME}`,  // SQL Server instance name
    trustServerCertificate: true // Add this line
  },
  port: parseInt(`${process.env.DB_PORT}`)
}

module.exports = config;


