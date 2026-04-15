class Advertisement {
    constructor( StartDate,
                 EndDate,
                 Advertiser,
                 DurationInSeconds,
                 FilePath,
                 TargetAudience,
                 AdvertType,
                 Priority,
                 ClickThroughURL,
                 AdvertID
                  ) {
        this.AdvertID = AdvertID;
        this.AdvertTitle = AdvertTitle;
        this.StartDate = StartDate;
        this.EndDate = EndDate;
        this.Advertiser = Advertiser;
        this.DurationInSeconds = DurationInSeconds;
        this.FilePath = FilePath;
        this.TargetAudience = TargetAudience;
        this.AdvertType = AdvertType;
        this.Priority = Priority;
        this.ClickThroughURL = ClickThroughURL;
    }
  }
  
  export default Advertisement;