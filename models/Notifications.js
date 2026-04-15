class  Notifications{
    constructor(PackageID,NotificationTitle,NotificationBody,ScheduledTime,IsActive, NotificationID){
      this.PackageID = PackageID;
      this.NotificationTitle = NotificationTitle;
      this.NotificationBody = NotificationBody;
      this.ScheduledTime = ScheduledTime;
      this.IsActive = IsActive;
      this.NotificationID = NotificationID;
    }
  }




module.exports = Notifications;