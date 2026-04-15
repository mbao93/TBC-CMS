class Sales {
    constructor( StartDate,
                 EndDate,
                 SubscriptionID,
                 PaymentTransactionID,
                 PayerMobile,
                 ControlNumber
                  ) {
        this.StartDate = StartDate;
        this.EndDate = EndDate;
        this.SubscriptionID = SubscriptionID;
        this.PaymentTransactionID = PaymentTransactionID;
        this.PayerMobile = PayerMobile;
        this.ControlNumber = ControlNumber;
    }
  }
  
  export default Sales;