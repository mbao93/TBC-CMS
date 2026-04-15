const { stat } = require("fs");
const { off } = require("process");


class User{
    constructor(FirstName,LastName,Password,Email,ProfilePhoto,Phone,DepartmentID,officeLocation,StatusID,UserGroupId, UserName, CreatedBy, Description,StatusName ){
        this.FirstName = FirstName;
        this.LastName = LastName;
        this.Password = Password;
        this.Email = Email;
        this.ProfilePhoto = ProfilePhoto;
        this.Phone = Phone;
        this.DepartmentID = DepartmentID;
        this.officeLocation = officeLocation;
        this.StatusID = StatusID;
        this.UserGroupId = UserGroupId;
        this.UserName = UserName;
        this.CreatedBy = CreatedBy;
        this.StatusName = StatusName;
        this.Description = Description;
    }   
  }

  module.exports =  User;