import React from 'react';

function Team() {
    return (
        <div className='container'>
            <div className='row p-3  mt-5  border-top'>
                <h2 className='text-center   '>People</h2>
            </div>

            <div className='row p-3  text-muted fs-6' 
            style={{ lineHeight: "1.8", fontSize: "1.2em" }}>
               
                <div className='col-5 p-3 text-center'>
                    <img src='media\images\nithinKamath.jpg' style={{borderRadius:"100%",width:"50%"}}></img>
                    <h5 className='mt-5'>Nithin Kamath</h5>
                    <p className='text-gray'>Founder, CEO</p>
                  
                   </div>
                <div className='col-7 p-3'>
                    <p>Nithin bootstrapped and founded Zerodha in 2010 to overcome the hurdles he faced during his decade long stint as a trader. Today, Zerodha has changed the landscape of the Indian broking industry.</p>

                    <p> He is a member of the SEBI Secondary Market Advisory Committee (SMAC) and the Market Data Advisory Committee (MDAC).</p>

                    <p> Playing basketball is his zen.</p>
                    <p >Connect on <a href='' style={{textDecoration:"None"}}>Homepage</a> / <a href=''style={{textDecoration:"None"}}>TradingQnA</a> / <a href='' style={{textDecoration:"None"}}>Twitter</a></p>
                </div>

            </div>
        </div>
    );
}

export default Team;