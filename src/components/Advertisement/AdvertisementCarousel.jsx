import React from 'react';
import Slider from 'react-slick';
import './AdvertisementCarousel.css';

const adsData = [
  {
    img: '/ads/iphone16.jpg', // Replace with your image paths
    alt: 'Biggest Deal Of The Year iPhone 16',
    title: 'Biggest Deal Of The Year iPhone 16',
    description: 'From ₹51,999* Pay Only ₹8,665/m',
    info: 'Festive offer by Big Billion Days'
  },
  {
    img: '/ads/another-ad.jpg',
    alt: 'Up To 50% OFF',
    title: 'Save Big On Laptops',
    description: 'Up To 50% OFF & Free Shipping',
    info: 'Limited Time Only!'
  }
  // Add more promotions as needed
];

const AdvertisementCarousel = () => {
  const settings = {
    dots: true,
    infinite: true,
    speed: 550,
    slidesToShow: 1,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 3000,
    arrows: true,
  };

  return (
    <div className="carousel-wrapper">
      <Slider {...settings}>
        {adsData.map((ad, idx) => (
          <div key={idx} className="carousel-slide">
            <img src={ad.img} alt={ad.alt} className="carousel-img" />
            <div className="carousel-info">
              <h2>{ad.title}</h2>
              <p>{ad.description}</p>
              <span>{ad.info}</span>
            </div>
          </div>
        ))}
      </Slider>
    </div>
  );
};

export default AdvertisementCarousel;
