import React from 'react';

function LeftSection({ imgURL, productName, productDescription, tryDemo, learnMore, googlePlay, appStore }) {
    return (
        <div className='container mt-5 '>
            <div className='row'>
                <div className='col-6 '>
                    <img src={imgURL} />
                </div>

                <div className='col-6  p-5 mt-5'>
                    <h1> {productName}</h1>
                    <p>{productDescription}</p>
                    <div>  <a href={tryDemo}   style={{textDecoration:"None"}}>Try Demo</a>
                        <a href={learnMore} style={{margin:"50px",textDecoration:"None"}}>Learn More <i class="fa fa-long-arrow-right" aria-hidden="true"></i></a>
                    </div>
                    <div className='mt-3 mb-3'>
                        <a href={googlePlay} style={{textDecoration:"None"}}><img src='media\images\googlePlayBadge.svg' /> </a>
                        <a href={appStore} style={{textDecoration:"None"}}><img src='media\images\appstoreBadge.svg' /> </a>
                    </div>

                </div>
            </div>
        </div>
    );
}

export default LeftSection;