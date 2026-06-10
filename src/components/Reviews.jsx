import React from 'react'
import "../styles/review.css"

import { FaStar } from "react-icons/fa";

import { Carousel } from 'react-responsive-carousel';

// Import Swiper React components
import { Swiper, SwiperSlide } from 'swiper/react';

// Import Swiper styles
import 'swiper/css';
import 'swiper/css/free-mode';
import 'swiper/css/pagination';

// import required modules
import { FreeMode } from 'swiper/modules';

const Reviews = () => {
    return (
        <>
            <section>
                <div className="review">
                    <Swiper
                        slidesPerView={4}
                        spaceBetween={30}
                        freeMode={true}
                        loop={true}
                        grabCursor={true}
                        freeMode={true}
                        autoplay={{
                            delay: 2500,
                            disableOnInteraction: false,
                        }}
                        pagination={{
                            clickable: true,
                        }}
                        modules={[FreeMode]}
                        className="mySwiper"
                    >
                        <SwiperSlide>
                            <div className='review_div'>
                                <img src="/images/review-face.jpg" alt="" />
                                <div className='review_para'>
                                    <p>Lorem ipsum dolor, sit amet consectetur adipisicing elit. Consequuntur velit voluptatibus atque maxime excepturi. Illum consequuntur voluptas, quas nobis ad error deleniti officiis odit molestiae atque esse unde libero? Officia.</p>
                                </div>
                                <h4>Aftab Islam</h4>
                                <small>CEO</small>
                                <ul className='review_star'>
                                    <li><FaStar /></li>
                                    <li><FaStar /></li>
                                    <li><FaStar /></li>
                                    <li><FaStar /></li>
                                    <li><FaStar /></li>
                                </ul>
                            </div>
                        </SwiperSlide>
                        <SwiperSlide>Slide 2</SwiperSlide>
                        <SwiperSlide>Slide 3</SwiperSlide>
                        <SwiperSlide>Slide 4</SwiperSlide>
                        <SwiperSlide>Slide 5</SwiperSlide>
                        <SwiperSlide>Slide 6</SwiperSlide>
                        <SwiperSlide>Slide 7</SwiperSlide>
                        <SwiperSlide>Slide 8</SwiperSlide>
                        <SwiperSlide>Slide 9</SwiperSlide>
                    </Swiper>
                </div>
            </section>
        </>
    )
}

export default Reviews