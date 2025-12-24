import React, { useEffect, useRef, useState } from "react";
import image from "./images/TV.jpg" 
import image2 from "./images/mobile.jpg" 
import image3 from "./images/multiple.jpg"
import image4 from "./images/image1.jpg"
import image5 from "./images/image2.jpg"
import image6 from "./images/image3.jpg"
import image7 from "./images/image4.jpg"
import image8 from "./images/image5.jpg"
import image9 from "./images/image6.jpg"

// FAQ Component
const faqs = [
  {
    question: "What is Netflix?",
    answer: "Netflix is a streaming service that offers a wide variety of award-winning TV shows, movies, anime, documentaries, and more."
  },
  {
    question: "How much does Netflix cost?",
    answer: "Watch Netflix on your smartphone, tablet, Smart TV, laptop, or streaming device, all for one low monthly price."
  },
  {
    question: "Where can I watch?",
    answer: "Watch anywhere, anytime. Sign in with your Netflix account to watch instantly on the web at netflix.com."
  },
  {
    question: "How do I cancel?",
    answer: "Netflix is flexible. There are no pesky contracts and no commitments. Cancel online anytime."
  },
  {
    question: "What can I watch on Netflix?",
    answer: "Netflix has an extensive library of feature films, documentaries, TV shows, anime, award-winning Netflix originals, and more."
  }
];

const FAQ = () => {
  const [openIndex, setOpenIndex] = useState(null);
  const toggleFAQ = (index) => setOpenIndex(openIndex === index ? null : index);

  return (
    <section style={faqSectionStyle}>
      <h2 style={faqTitleStyle}>Frequently Asked Questions</h2>
      <div style={faqContainerStyle}>
        {faqs.map((faq, index) => (
          <div key={index} style={faqItemStyle}>
            <div style={faqQuestionStyle} onClick={() => toggleFAQ(index)}>
              {faq.question}
              <span style={faqIconStyle}>{openIndex === index ? "-" : "+"}</span>
            </div>
            {openIndex === index && <div style={faqAnswerStyle}>{faq.answer}</div>}
          </div>
        ))}
      </div>
    </section>
  );
};

// Main App
const App = () => {
  const carouselRef = useRef(null);
  let scrollPos = 0;

  const scrollToContent = () => {
    const contentSection = document.querySelector(".content");
    if (contentSection) contentSection.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    let animationFrame;
    const autoScroll = () => {
      if (carouselRef.current) {
        scrollPos += 1;
        if (scrollPos >= carouselRef.current.scrollWidth / 2) scrollPos = 0;
        carouselRef.current.scrollLeft = scrollPos;
      }
      animationFrame = requestAnimationFrame(autoScroll);
    };
    autoScroll();
    return () => cancelAnimationFrame(animationFrame);
  }, []);

  return (
    <div style={{ backgroundColor: "#000", color: "#fff", overflowX: "hidden" }}>
      {/* Header */}
      <header style={headerStyle}>
        <div style={logoStyle}>Netflix</div>
        <nav>
          <a href="#" style={navLinkStyle}>Home</a>
          <a href="#" style={navLinkStyle}>TV Shows</a>
          <a href="#" style={navLinkStyle}>Movies</a>
          <a href="#" style={navLinkStyle}>My List</a>
        </nav>
      </header>

    {/* Hero Section */}
<section style={heroStyle}>
  <h1 style={heroH1Style}>Unlimited movies, TV shows, and more.</h1>
  <p style={heroPStyle}>Watch anywhere. Cancel anytime.</p>

  {/* Sign Up Form + Get Started Button */}
  <form 
    onSubmit={(e) => { 
      e.preventDefault(); 
      const email = e.target.email.value; 
      alert(`Sign Up with email: ${email}`); 
      e.target.email.value = ""; 
    }} 
    style={signUpFormStyle}
  >
    <input
      type="email"
      name="email"
      placeholder="Email address"
      required
      style={signUpInputStyle}
    />
    <button type="submit" style={heroBtnStyle}>Get Started</button>
  </form>
</section>

      {/* Content Sections */}
      <section style={contentStyle} className="content">
        <div style={textStyle}>
          <h2>Enjoy on your TV</h2>
          <p>Watch on Smart TVs, Playstation, Xbox, Chromecast, Apple TV, Blu-ray players, and more.</p>
        </div>
        <div style={mediaStyle}>
          <img src={image} alt="TV placeholder" style={mediaImgStyle}/>
        </div>
      </section>

      <section style={{ ...contentStyle, backgroundColor: "#000" }}>
        <div style={mediaStyle}>
          <img src={image2} alt="Mobile placeholder" style={mediaImgStyle}/>
        </div>
        <div style={textStyle}>
          <h2>Download your shows to watch offline</h2>
          <p>Save your favorites easily and always have something to watch.</p>
        </div>
      </section>

      <section style={contentStyle}>
        <div style={textStyle}>
          <h2>Watch everywhere</h2>
          <p>Stream unlimited movies and TV shows on your phone, tablet, laptop, and TV without paying more.</p>
        </div>
        <div style={mediaStyle}>
          <img src={image3} alt="Multiple devices placeholder" style={mediaImgStyle}/>
        </div>
      </section>

      {/* Carousel */}
      <section style={carouselStyle}>
        <h2 style={{ textAlign: "center", fontSize: "2rem", marginBottom: "20px" }}>Popular on Netflix</h2>
        <div ref={carouselRef} style={carouselTrackStyle}>
          {Array.from({ length: 14 }).map((_, index) => (
            <div key={index} style={carouselItemStyle}>
        <img src={image4} alt="Multiple devices placeholder" style={mediaImgStyle}/>
            </div>
          ))}
        </div>
      </section>

      {/* FAQ */}
      <FAQ />

      {/* Contact Section */}
<section style={contactSectionStyle}>
  <p style={contactTextStyle}>
    Questions? Contact us at <a href="mailto:support@netflixclone.com" style={contactLinkStyle}>support@netflixclone.com</a>
  </p>
</section>

{/* Footer */}
<footer style={footerStyle}>
  <p>&copy; 2025 Netflix Clone. All rights reserved.</p>
</footer>


      {/* Footer */}
      <footer style={footerStyle}>
        <p>Questions? Contact us at support@netflixclone.com</p>
        <p>&copy; 2025 Netflix Clone. All rights reserved.</p>
      </footer>
    </div>
  );
};

/* Inline Styles */
const headerStyle = { position:"fixed", top:0, width:"90%", height:"60px", display:"flex", justifyContent:"space-between", alignItems:"center", padding:"0 40px", zIndex:100, background:"rgba(0,0,0,0.7)" };
const logoStyle = { fontSize:"1.5rem", fontWeight:"bold", color:"#e50914" };
const navLinkStyle = { marginLeft:"20px", color:"#fff", fontWeight:500, textDecoration:"none" };

const heroStyle = { height:"100vh", background:"linear-gradient(to bottom, rgba(0,0,0,0.7), rgba(0,0,0,0.7)), url('https://via.placeholder.com/1920x1080') center/cover no-repeat", display:"flex", flexDirection:"column", justifyContent:"center", alignItems:"center", textAlign:"center", padding:"0 20px" };
const heroH1Style = { fontSize:"3rem", maxWidth:"800px", marginBottom:"20px", lineHeight:1.2 };
const heroPStyle = { fontSize:"1.2rem", marginBottom:"30px", color:"#ccc" };
const heroBtnStyle = { backgroundColor:"#e50914", padding:"15px 30px", fontSize:"1.2rem", color:"#fff", borderRadius:"4px", cursor:"pointer" };

const contentStyle = { padding:"80px 20px", display:"flex", alignItems:"center", justifyContent:"space-around", flexWrap:"wrap", backgroundColor:"#141414" };
const textStyle = { maxWidth:"500px", margin:"20px" };
const mediaStyle = { maxWidth:"500px", margin:"20px" };
const mediaImgStyle = { width:"100%", borderRadius:"8px" };

const carouselStyle = { backgroundColor:"#141414", padding:"60px 20px", position:"relative" };
const carouselTrackStyle = { display:"flex", gap:"20px", overflow:"hidden", scrollBehavior:"smooth" };
const carouselItemStyle = { minWidth:"200px", flexShrink:0, borderRadius:"8px", transition:"transform 0.3s" };
const carouselImgStyle = { width:"100%", borderRadius:"8px" };

const faqSectionStyle = { backgroundColor: "#141414", color: "#fff", padding: "60px 20px", textAlign: "center" };
const faqTitleStyle = { fontSize: "2rem", marginBottom: "40px" };
const faqContainerStyle = { maxWidth: "800px", margin: "0 auto", textAlign: "left" };
const faqItemStyle = { borderBottom: "1px solid #333", padding: "20px 0", cursor: "pointer" };
const faqQuestionStyle = { fontSize: "1.2rem", display: "flex", justifyContent: "space-between", alignItems: "center" };
const faqIconStyle = { fontSize: "1.5rem" };
const faqAnswerStyle = { marginTop: "10px", fontSize: "1rem", color: "#ccc" };

const footerStyle = { backgroundColor:"#141414", color:"#999", textAlign:"center", padding:"40px 20px", fontSize:"0.9rem" };
const signUpFormStyle = {
  display: "flex",
  justifyContent: "center",
  alignItems: "center",
  flexWrap: "wrap",
  gap: "10px",
  marginTop: "20px"
};

const signUpInputStyle = {
  padding: "15px",
  fontSize: "1rem",
  width: "300px",
  borderRadius: "4px",
  border: "none"
};
const contactSectionStyle = {
  backgroundColor: "#141414",
  color: "#999",
  padding: "40px 20px",
  textAlign: "center",
  fontSize: "1rem"
};

const contactTextStyle = { margin: 0 };
const contactLinkStyle = { color: "#999", textDecoration: "underline" };



export default App;
