import React from "react";
import "../App.css"; 

const newsData = [
  {
    img: process.env.PUBLIC_URL + "/image/news01.png",
    title: "Encouraging Craftsmanship",
    desc: "Learning provides the environment and inspiration to create and exhibit that brings people together to build connections to community.",
  },
  {
    img: process.env.PUBLIC_URL + "/image/news02.png", // 👈 uploaded image
    title: "Artistic Installations",
    desc: "Innovative craftsmanship captured through detailed installations that inspire future generations.",
  },
  {
    img: process.env.PUBLIC_URL + "/image/news03.png",
    title: "Preserving Local Traditions",
    desc: "Our exhibitions highlight traditional crafts while blending them with modern artistic vision.",
  },
  {
    img: process.env.PUBLIC_URL + "/image/news04.png",
    title: "Community Building",
    desc: "Through creative workshops, we connect people to stories behind every artwork.",
  },
  {
    img: process.env.PUBLIC_URL + "/image/news05.png",
    title: "Celebrating Talent",
    desc: "We honor and showcase the hidden talents of craftsmen who bring cultural heritage alive.",
  },
  {
    img: process.env.PUBLIC_URL + "/image/news06.png",
    title: "Inspiring Generations",
    desc: "Our exhibitions inspire young minds to explore the beauty of craftsmanship.",
  },
];

const News = () => {
  return (
    <section className="news-section">
      <h2 className="news-title">
        Tala In <span>News</span>
      </h2>
      <div className="news-grid">
        {newsData.map((item, index) => (
          <div className="news-card" key={index}>
            <img src={item.img} alt={item.title} className="news-img" />
            <h3 className="news-card-title">{item.title}</h3>
            <p className="news-desc">{item.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default News;
