const { stat } = require("fs");
const { off } = require("process");


class Status{
    constructor(StatusID, Description,StatusName ){
        this.StatusID = StatusID;
        this.StatusName = StatusName;
        this.Description = Description;
    }   
  }

  module.exports =  Status;