import React from 'react'
import { NavLink } from 'react-router-dom'
import { BsWhatsapp } from "react-icons/bs";

import "../styles/what-we-can.css"

const WhatWeCanDo = () => {
  return (
    <>
      <div className="weCanSection">
        <div className="container">
          <div className="row">
            <div className="col-lg-6">
              <h4>OUR ANVANTAGES</h4>
              <h2>What We Can Do For you</h2>
              <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Animi vitae a ullam accusantium aut nesciunt ea amet odit harum, architecto in similique explicabo quos sapiente laborum possimus non mollitia optio.</p>
              <p>Lorem ipsum dolor, sit amet consectetur adipisicing elit. Autem, ex? Dicta explicabo minus eos nostrum facere ducimus magnam unde exercitationem nihil corrupti nisi, id aspernatur, inventore voluptate quam. Necessitatibus doloremque provident repellendus esse repudiandae, totam, officiis, fuga nulla debitis praesentium impedit ut labore. Cum quam minus debitis porro eius qui.</p>
              <p>Lorem ipsum dolor, sit amet consectetur adipisicing elit. Autem, ex? Dicta explicabo minus eos nostrum facere ducimus magnam unde exercitationem nihil corrupti nisi, id aspernatur, inventore voluptate quam. Necessitatibus doloremque provident repellendus esse repudiandae, totam, officiis, fuga nulla debitis praesentium impedit ut labore. Cum quam minus debitis porro eius qui.</p>

              <div className="we_can_whatsapp_btn">
                <a
                  href="https://wa.me/971564911220?text=Hello%20Elite%20Guard%20Team%2C%20I%27d%20like%20a%20quote%20for..."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="whatsapp-small-btn"
                >
                  <span style={{ fontSize: "1.5rem" }}>
                    <BsWhatsapp size={25} className='we_can_whatsapp_btn_icon' />
                  </span>{" "}
                  Chat on WhatsApp
                </a>
              </div>
            </div>
            <div className="col-lg-6">
              <img src="/images/home-we-can.jpeg" alt="" />
            </div>
          </div>
        </div>
      </div>
    </>
  )
}

export default WhatWeCanDo