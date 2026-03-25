import React from 'react';

function Brokerage() {
    return (
           <div className='conatiner '>
           
             
             <div className='row p-5 mt-5 text-center  border-top '>
             
               <div className='col-8 p-4'>
           <a href=''style={{textDecoration:"None"}}> <h3 className='fs-5'> Brokerage Calculator</h3></a>                  
              
              <ul style={{textAlign:"left",lineHeight:"0.75"}} className='text-muted'>
                    <li></li>
                </ul></div>
               <div className='col-4 p-4 text-center'>
            <a href='' style={{textDecoration:"None"}}><h3 className='fs-5'>List of charges</h3></a>     
             </div>

             </div>
             <div className='row p-5'>
                <div className='p-5 'style={{lineHeight:"2"}} >
                    <h4 className='fs-4'>Disclaimer</h4>
                    <p className='mt-4 fs-6'>For Delivery based trades, a minimum of ₹0.01 will be charged per contract note. Clients who opt to receive physical contract notes will be charged ₹20 per contract note plus courier charges. Brokerage will not exceed the rates specified by SEBI and the exchanges. All statutory and regulatory charges will be levied at actuals. Brokerage is also charged on expired, exercised, and assigned options contracts. Free investments are available only for our retail individual clients. Companies, Partnerships, Trusts, and HUFs need to pay 0.1% or ₹20 (whichever is less) as delivery brokerage. A brokerage of 0.25% of the contract value will be charged for contracts where physical delivery happens. For netted off positions in physically settled contracts, a brokerage of 0.1% will be charged.</p>
                </div>
             </div>
            
        </div>
      );
}

export default Brokerage;