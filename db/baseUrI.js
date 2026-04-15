"use strict";

const config = require("../config/dbconfig");
const sql = require("mssql");
const { BaseUri } = require('../models');
require("dotenv").config();

// ADD BASEURL
async function AddBaseUri(BaseUri) {
    try {
        let pool = await sql.connect(config);
        let addBaseUri = await pool
          .request()
          .input('Title', sql.NVarChar(50), BaseUri.Title) 
          .input('BaseURI', sql.NVarChar(100), BaseUri.BaseURI)
          .input('Description', sql.Text, BaseUri.Description)
          .execute('spAddBaseURI');
        return addBaseUri.recordsets;
    } catch (err) {
        console.error('Error add Advert:', err);
        throw err; 
    }
}

//Get All BaseURI
  async function GetAllUri() {
    try {
      let pool = await sql.connect(config);
      let getAllUri = await pool
        .request()
        .execute('spGetAllBAseURI');
      return getAllUri.recordsets;
    } catch (err) {
      console.error('Error Get All Adverts:', err);
      throw err; // Rethrow the error to be handled by the caller
    }
  };

module.exports = {
    AddBaseUri: AddBaseUri,
    GetAllUri: GetAllUri
}