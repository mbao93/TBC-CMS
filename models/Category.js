const { stat } = require("fs");
const { off } = require("process");

class  Category{
    constructor(CategoryID,CategoryName,Description){
        this.CategoryID = CategoryID;
        this.CategoryName = CategoryName;
        this.Description = Description;
    }
  }

module.exports = Category;
