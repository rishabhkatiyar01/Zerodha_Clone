import React from 'react';

function CreateTicket() {
  return (
    <div className='container'>
      <div className='row p-5  mt mb'>
        <h1 className='fs-2 text-center mb-5'>To create a ticket, select a relevent topic</h1>

        <div className='col-4 p  mt mb-5'>
          <h4 ><i class="fa-solid fa-circle-plus"></i> Account Opening</h4><ul>
            <li> <a href='' style={{ textDecoration: "None", lineHeight: "2" }}>Resident individual</a></li><br />
            <li><a href='' style={{ textDecoration: "None", lineHeight: "2" }}>Minor</a></li><br />
            <li><a href='' style={{ textDecoration: "None", lineHeight: "2" }}>Non Resident Indian (NRI)</a></li><br />
            <li><a href='' style={{ textDecoration: "None", lineHeight: "2" }}>Company, Partnership, HUF and LLP</a></li><br />
            <li> <a href='' style={{ textDecoration: "None", lineHeight: "2" }}>Glossary</a></li>
          </ul>
        </div>
        <div className='col-4 p  mt mb5'>
          <h4 > <i class="fa-solid fa-user"></i> Your zerodha Account </h4>
          <ul>
            <li> <a href='' style={{ textDecoration: "None", lineHeight: "2" }}>Your Profile</a></li><br />
            <li><a href='' style={{ textDecoration: "None", lineHeight: "2" }}>Account modification</a></li><br />
            <li><a href='' style={{ textDecoration: "None", lineHeight: "2" }}>Client Master Report (CMR) and Depository Participant (DP)</a></li><br />
            <li><a href='' style={{ textDecoration: "None", lineHeight: "2" }}>Nomination</a></li><br />
            <li> <a href='' style={{ textDecoration: "None", lineHeight: "2" }}>Transfer and conversion of securities</a></li>
          </ul>
        </div>
        <div className='col-4 p  mt mb-5'>
          <h4 > <i class="fa-solid fa-chart-column"></i> Kite</h4>
          <ul>
            <li> <a href='' style={{ textDecoration: "None", lineHeight: "2" }}>IPO</a></li><br />
            <li><a href='' style={{ textDecoration: "None", lineHeight: "2" }}> Trading FAQs</a></li><br />
            <li><a href='' style={{ textDecoration: "None", lineHeight: "2" }}> Margin Trading Facility (MTF) and Margins</a></li><br />
            <li><a href='' style={{ textDecoration: "None", lineHeight: "2" }}>Charts and orders</a></li><br />
            <li> <a href='' style={{ textDecoration: "None", lineHeight: "2" }}> Alerts and Nudges</a></li> <br />
            <li><a href='' style={{ textDecoration: "None", lineHeight: "2" }}>General</a></li>
          </ul>
        </div>

        <div className='col-4 p  mt-5 mb'>
          <h4 ><i class="fa-solid fa-credit-card"></i> Funds</h4><ul>
            <li> <a href='' style={{ textDecoration: "None", lineHeight: "2" }}>Add money</a></li><br />
            <li><a href='' style={{ textDecoration: "None", lineHeight: "2" }}>Withdraw money</a></li><br />
            <li><a href='' style={{ textDecoration: "None", lineHeight: "2" }}>Add bank accounts</a></li><br />
            <li><a href='' style={{ textDecoration: "None", lineHeight: "2" }}>eMandates</a></li><br />
          </ul>
        </div>
        <div className='col-4 p  mt-5 mb'>
          <h4 > <i class="fa-solid fa-c"></i> Console</h4>
          <ul>
            <li> <a href='' style={{ textDecoration: "None", lineHeight: "2" }}>Portfolio</a></li><br />
            <li><a href='' style={{ textDecoration: "None", lineHeight: "2" }}>Corporate actions</a></li><br />
            <li><a href='' style={{ textDecoration: "None", lineHeight: "2" }}>Funds statement</a></li><br />
            <li><a href='' style={{ textDecoration: "None", lineHeight: "2" }}>Reports</a></li><br />
            <li> <a href='' style={{ textDecoration: "None", lineHeight: "2" }}>Profile</a></li><br/>
            <li> <a href='' style={{ textDecoration: "None", lineHeight: "2" }}>Segments</a></li>
          </ul>
        </div>
        <div className='col-4 p  mt-5 mb'>
          <h4 > <i class="fa-solid fa-coins"></i> Coin</h4>
          <ul>
            <li> <a href='' style={{ textDecoration: "None", lineHeight: "2" }}>Mutual funds</a></li><br />
            <li><a href='' style={{ textDecoration: "None", lineHeight: "2" }}> National Pension Scheme (NPS)</a></li><br />
            <li><a href='' style={{ textDecoration: "None", lineHeight: "2" }}> Fixed Deposit (FD)</a></li><br />
            <li><a href='' style={{ textDecoration: "None", lineHeight: "2" }}>Features on Coin</a></li><br />
            <li> <a href='' style={{ textDecoration: "None", lineHeight: "2" }}> Payments and Orders</a></li> <br />
            <li><a href='' style={{ textDecoration: "None", lineHeight: "2" }}>General</a></li>
          </ul>
        </div>
      </div>
    </div>


  );
}

export default CreateTicket;