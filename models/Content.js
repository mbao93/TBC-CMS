const { stat } = require("fs");
const { off } = require("process");

  class Content {
    constructor({
        ProductID,
        CategoryID,
        Title,
        Description,
        StreamName,
        FontCoverUriID,
        BackCoverPath,
        Poster,
        ContentBody,
        ReleaseDate,
        PostingLocation,
        StatusID,
        StartDate,
        EndDate,
        Author,
        TagID,
        IsTrashed,
        Views,
        IsTrending,
        TrailerUrl,
        IsPublish,
        UriID,
        FontCoverRef
    }) {
        this.ProductID = ProductID;
        this.CategoryID = CategoryID;
        this.Title = Title;
        this.Description = Description;
        this.StreamName = StreamName;
        this.FontCoverUriID = FontCoverUriID;
        this.BackCoverPath = BackCoverPath;
        this.Poster = Poster;
        this.ContentBody = ContentBody;
        this.ReleaseDate = ReleaseDate;
        this.PostingLocation = PostingLocation;
        this.StatusID = StatusID;
        this.StartDate = StartDate;
        this.EndDate = EndDate;
        this.Author = Author;
        this.TagID = TagID;
        this.IsTrashed = IsTrashed;
        this.Views = Views;
        this.IsTrending = IsTrending;
        this.TrailerUrl = TrailerUrl;
        this.IsPublish = IsPublish;
        this.UriID = UriID;
        this.FontCoverRef = FontCoverRef;
    }
}

module.exports = Content;
