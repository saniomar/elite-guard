import React from 'react'
import { NavLink } from 'react-router-dom'
import "../styles/home-about.css"

const HomeAbout = () => {
  return (
    <>
        <div className="home_about">
            <div className="container">
                <div className="row">
                    <div className="col-lg-5">
                        <h4>Who Is Clearview?</h4>
                        <h2>About Our Company</h2>
                        <p><b>A specialized team of experienced technicians thriving to help clients in their needs.</b></p>
                        <p>Since 2001, ClearView has specialized in repairing and replacing auto glass, windshields, automotive tinting, mobile services and more!</p>
                        <p>Our full line of services is backed by decades of delivering quality workmanship and value to our customers. At ClearView, we pride ourselves on providing superior products and services for every one of our customers. It's what makes us the clear choice for all your glass needs.</p>
                        <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Iste laboriosam unde, fugit aspernatur nobis itaque ad ducimus labore dolor deserunt? Quas, voluptas doloremque. Numquam optio vitae esse iusto aliquam ea. Voluptas, iusto? Ex laudantium distinctio illo perferendis officiis. At, quam! Odio laboriosam praesentium ipsum voluptatibus pariatur officiis odit natus nesciunt enim perferendis.</p>
                        <div className="about_more_btn">
                            <NavLink to="/about-us" className="btn"> Read More </NavLink>
                        </div>
                    </div>
                    <div className="col-lg-7">
                        <iframe width="100%" height="450" className='home_about_video' src="https://www.youtube.com/embed/bCKiX-vZif4?si=rSozoGhV7FhNm0Gu" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerPolicy="strict-origin-when-cross-origin" allowFullScreen></iframe>
                    </div>
                </div>
            </div>
        </div>
    </>
  )
}

export default HomeAbout