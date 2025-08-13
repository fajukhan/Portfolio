import React from 'react'
import img75 from '../components/img75.jpeg';
import img41 from '../components/img41.png';
import img42 from '../components/img42.png';
import img22 from '../components/img22.jpg';
import { FaFacebook } from "react-icons/fa";
import { FaLinkedin } from "react-icons/fa";
import { FaInstagramSquare } from "react-icons/fa";
import { FaTwitterSquare } from "react-icons/fa";
import { useEffect, useState } from 'react';
import { FaChessKnight, FaCode, FaChartLine } from "react-icons/fa";
import { FaLaptopCode } from "react-icons/fa";
import { FaUserGroup } from "react-icons/fa6";
import { SiAntdesign } from "react-icons/si";
import { FaTicketAlt, FaInfoCircle, FaEye } from "react-icons/fa";
import { FaDatabase, FaPaintBrush } from "react-icons/fa";
import { FaPhone, FaEnvelope, FaPaperPlane } from "react-icons/fa";
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faFacebookF, faTwitter, faInstagram, faLinkedinIn } from '@fortawesome/free-brands-svg-icons';
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import { FaYoutube } from "react-icons/fa";
import { MdOutgoingMail } from "react-icons/md";





function Home() {

 const titles = ["Fronted Developer", "UI/UX Designer", "Content Writer", "React JS Coder"];
    const [currentTitle, setCurrentTitle] = useState(0);

    useEffect(() => {
        const interval = setInterval(() => {
            setCurrentTitle((prev) => (prev + 1) % titles.length);
        }, 1000);
        return () => clearInterval(interval);
    }, []);

    // About Us
    const [activeTab, setActiveTab] = useState('skills');

  const data = {
    skills: [
      {
        title: "Html, Css, Javascript,  Jquary, Bootstrap, ReactJs, Sql.",
        description: "The ability to debug, optimize, and build logical solutions for development challenges."
      },
      {
        title: "Web and user interface design - Development",
        description: "Websites, web experiences."
      },
      {
        title: "Interaction design – Animation",
        description: "I like to move it move it."
      }
    ],
 

    education: [
      {
        title: "Bachelor's in Arts",
        description: "Goverment Lohia College (2023)"
      },

       {
        title: "Master of Computer Application (MCA)",
        description: "Vivekananda Global University (Appearing)"
      },
      {
        title: "Web Development FullStack Certification",
        description: "Versai Academy (2025)"
      }
    ]
  };

  // Contact
 const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Handle form submission here
    console.log(formData);
    alert('Message sent successfully!');
    setFormData({
      name: '',
      email: '',
      subject: '',
      message: ''
    });
  };

  // scrolling
useEffect(() => {
  const navLinks = document.querySelectorAll('.nav-link');
  
  const handleScroll = () => {
    let current = '';
    
    document.querySelectorAll('div[id]').forEach(section => {
      const sectionTop = section.offsetTop;
      if (window.scrollY >= sectionTop - 100) {
        current = section.getAttribute('id');
      }
    });

    navLinks.forEach(link => {
      link.classList.remove('active');
      if (link.getAttribute('href') === `#${current}`) {
        link.classList.add('active');
      }
    });
  };

  window.addEventListener('scroll', handleScroll);
  return () => window.removeEventListener('scroll', handleScroll);
}, []);


// Add this useEffect hook to your component
useEffect(() => {
  const navbar = document.querySelector('.navbar');
  const handleScroll = () => {
    if (window.scrollY > 50) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  };

  window.addEventListener('scroll', handleScroll);
  return () => window.removeEventListener('scroll', handleScroll);
}, []);


// Slick slider settings
  const settings = {
    dots: false,
    infinite: true,
    speed: 1500,
    slidesToShow: 3,
    slidesToScroll: 1,
    initialSlide: 0,
     autoplay: true,           // Enable autoplay
    autoplaySpeed: 500,      // Change slide every 3 seconds
    pauseOnHover: true,       // Pause on hover
    cssEase: "ease-in-out",
    responsive: [
      {
        breakpoint: 1024,
        settings: {
          slidesToShow: 2,
          slidesToScroll: 1,
          infinite: true,
          dots: true
        }
      },
      {
        breakpoint: 768,
        settings: {
          slidesToShow: 1,
          slidesToScroll: 1,
          initialSlide: 1
        }
      }
    ]
  };

  const services = [
    {
      icon: <FaChessKnight className="service-icon text-white1 fs-3" />,
      title: "Business Strategy",
      description: "I throw myself down among the tall grass by the stream as I lie close to the earth."
    },
    {
      icon: <FaCode className="service-icon text-white1 fs-3" />,
      title: "Website Development",
      description: "I throw myself down among the tall grass by the stream as I lie close to the earth."
    },
    {
      icon: <FaChartLine className="service-icon text-white1 fs-3" />,
      title: "Marketing & Reporting",
      description: "I throw myself down among the tall grass by the stream as I lie close to the earth."
    },
    {
      icon: <FaLaptopCode className="service-icon text-white1 fs-3" />,
      title: "Mobile App Development",
      description: "I throw myself down among the tall grass by the stream as I lie close to the earth."
    },
    {
      icon: <FaUserGroup className="service-icon text-white1 fs-3" />,
      title: "Lead Developer",
      description: "I throw myself down among the tall grass by the stream as I lie close to the earth."
    },
    {
      icon: <SiAntdesign className="service-icon text-white1 fs-3" />,
      title: "Ui & Ux",
      description: "I throw myself down among the tall grass by the stream as I lie close to the earth."
    }
  ];

  

  return( <div>
    {/* Header */}
 {/* Header with sticky navbar */}
  <header className='bckimg1 position-relative'>
  {/* Sticky Navbar */}
  <nav className=" navbar navbar-expand-lg navbar-dark fixed-top" style={{ backgroundColor: 'transparent' }}>
    <div className="container">
      {/* Logo/Brand */}
      <a className="navbar-brand" href="#">
        <img className="img-fluid" src={img75} alt="img1" style={{ width: '80px', borderRadius:'50px', position:'relative'}} />
        
      </a>

  

      {/* Mobile Toggle Button */}
      <button 
        className="navbar-toggler" 
        type="button" 
        data-bs-toggle="collapse" 
        data-bs-target="#navbarContent"
        aria-controls="navbarContent" 
        aria-expanded="false" 
        aria-label="Toggle navigation"
        onClick={() => document.querySelector('.hero-content').classList.toggle('d-none')}
      >
        <span className="navbar-toggler-icon"></span>
      </button>

      {/* Navbar Content - Collapsible */}
      <div className="collapse navbar-collapse" id="navbarContent">
        <ul className=" navbar-nav me-auto mb-2 pb-3 mb-lg-0" style={{paddingLeft:'100px'}}>
          <li className="nav-item">
            <a className="nav-link active" href="#">Home</a>
          </li>
          <li className="nav-item">
            <a className="nav-link" href="#about">About</a>
          </li>
          <li className="nav-item">
            <a className="nav-link" href="#services">Services</a>
          </li>
          <li className="nav-item">
            <a className="nav-link" href="#protfolio">Portfolio</a>
          </li>
          <li className="nav-item">
            <a className="nav-link" href="#blog">Blog</a>
          </li>
          <li className="nav-item">
            <a className="nav-link" href="#contatct">Contact</a>
          </li>
        </ul>

        <div className="d-flex align-items-end gap-3">
          <a className='text-black fs-3' href="https://www.youtube.com/"><FaYoutube /></a>
          <a className='text-black fs-3' href="https://www.linkedin.com/in/afraj-khan-b05331290?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app"><FaLinkedin /></a>
          <a className='text-black fs-3' href="https://www.instagram.com/_faju_bhalim_?igsh=MTNna3I3Z3pxZHZldw=="><FaInstagramSquare /></a>
          <a className='text-black fs-3' href="https://myaccount.google.com/?hl=en&utm_source=OGB&utm_medium=act&gar=WzEyMF0"><MdOutgoingMail /></a>
      
         <a href="#contatct"><button className="buy-now-btn ms-2"style={{color:'black',fontWeight:'700',backgroundColor:'white'}}>ContactUs</button></a> 
        </div>
      </div>
    </div>
  </nav>

  {/* Hero Content */}
  <div className="container1 hero-content" style={{ paddingTop: '80px' }}>
    <div className="content p-5 mt-5">
      <p className='fs-5 text-black'>Welcome to my World</p>
      <h1 className="text-black">Hi, I'm Afraj Khan.</h1>
      <h1 className="changing-title">{titles[currentTitle]}</h1>
      <h1 className="text-black">based in India.</h1>
    </div>
  </div>
</header>

{/* Add this CSS */}
<style jsx>{`
  @media (min-width: 992px) {
    .hero-content.d-none {
      display: block !important;
    }
  }
`}</style>  
      {/* About-Us */}
    <div id='about' style={{ backgroundColor: '#191919', }}>
  <div  className="container py-4">
    <div className="row">
      {/* First Column - Image */}
      <div className="col-lg-4 col-md-12  mb-4 mb-lg-0">
        <div style={{ height: '600px', maxHeight: '100vh' }}>
          <img
            src={img41}
            alt="About me"
            className="img-fluid h-100 w-100"
            style={{ borderRadius: '10px', objectFit: 'cover' }}
          />
        </div>
      </div>
      
      {/* Second Column - Content */}
      <div className="col-lg-8 col-md-12">
        <h1 className="text-white py-3" style={{ fontSize: 'clamp(2rem, 5vw, 3.75rem)', fontWeight: 'bold' }}>
          About Me
        </h1>
        
        <p className="mb-4 " style={{ color: 'gray' }}>
      A strong foundation in HTML, CSS, JavaScript, and modern frameworks, we build everything from sleek landing pages to dynamic web applications. Whether you’re a startup, a small business, or an enterprise,  our goal is to bring your vision to life with precision and creativity.
        </p>
        
        {/* Navigation Tabs - Responsive */}
        <div className="d-flex flex-wrap mb-4" style={{ overflowX: 'auto', whiteSpace: 'nowrap' }}>
          <ul className="nav flex-nowrap flex-lg-wrap">
            <li className="nav-item">
              <button
                style={{
                  color: activeTab === 'skills' ? '#f9004d' : 'white',
                  backgroundColor: 'transparent',
                  border: 'none',
                  fontWeight: '600',
                  padding: '8px 16px',
                  borderBottom: activeTab === 'skills' ? '3px solid #f9004d' : '3px solid transparent',
                  transition: 'all 0.3s ease',
                  borderRadius: '0'
                }}
                className="nav-link"
                onClick={() => setActiveTab('skills')}
              >
                Skills
              </button>
            </li>
          
          
            <li className="nav-item">
              <button
                style={{
                  color: activeTab === 'education' ? '#f9004d' : 'white',
                  backgroundColor: 'transparent',
                  border: 'none',
                  fontWeight: '600',
                  padding: '8px 16px',
                  borderBottom: activeTab === 'education' ? '3px solid #f9004d' : '3px solid transparent',
                  transition: 'all 0.3s ease',
                  borderRadius: '0'
                }}
                className="nav-link"
                onClick={() => setActiveTab('education')}
              >
                Education & Certification
              </button>
            </li>
          </ul>
        </div>
        
        {/* Content Area */}
        <div className="tab-content">
          <div className={`tab-pane fade ${activeTab === 'skills' ? 'show active' : ''}`}>
            {data.skills.map((item, index) => (
              <div key={index} className="mb-3">
                <p style={{ color: 'white' }}>{item.title}</p>
                <p style={{ color: 'gray' }}>{item.description}</p>
              </div>
            ))}
          </div>
          
       
          
        
          
          <div className={`tab-pane fade ${activeTab === 'education' ? 'show active' : ''}`}>
            {data.education.map((item, index) => (
              <div key={index} className="mb-3">
                <p style={{ color: 'white' }}>{item.title}</p>
                <p style={{ color: 'gray' }}>{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  </div>
</div>

    {/* Services */}
 <div id='services' style={{ backgroundColor: '#101010', width: '100%' }}>
      <div className="container py-5">
        <div className="col-12 text-center">
          <h1 className='text-white siz2' style={{ textAlign: 'center', fontWeight: 'bold' }}>My Awesome Service</h1>
          <p className='py-3' style={{ color: 'gray', fontSize: '19px' }}>
            Delivering high-quality, reliable, and innovative solutions tailored to meet client <br /> needs with exceptional support and outstanding performance every time.
          </p>
        </div>

        <Slider {...settings}>
          {services.map((service, index) => (
            <div key={index} className="px-2">
              <div className="service-card h-100 p-4 mx-1">
                <div className="icon-wrapper mb-3">
                  {service.icon}
                </div>
                <h3 className="mb-3 text-white pt-3">{service.title}</h3>
                <p className="mb-0 text-light">{service.description}</p>
              </div>
            </div>
          ))}
        </Slider>
      </div>
    </div>


 {/* Protfolio */}
 <div id='protfolio' style={{backgroundColor:'#191919',width:'100%'}}>
<div className="container py-5">
    <div className="col-12 text-center">
      <h1 className='text-white siz2' style={{textAlign:'center', fontWeight:'bold'}}>My Latest Project</h1>
      <p className='py-3' style={{color:'gray',fontSize:'19px'}}>Take a look at my latest project, combining modern design, smart functionality, <br /> and real-world results for client satisfaction</p>
    </div>

      <div className="row g-4 pb-5">
        {/* Card 1 */}
        <div className="col-md-4" style={{height:'550px'}}>
          <div className="dev-card">
            <div className="card-bg-img bg-1"></div>
            <div className="card-content p-4">
              <h3 className="card-title">Fast Spring Pay</h3>
              <p className="card-text">Fast Spring Pay offers secure, instant payments for online businesses.</p>
              <button className="btn btn-outline-light mt-3">
                <FaInfoCircle className="me-2" /> NEW DETAILS
              </button>
            </div>
          </div>
        </div>

        {/* Card 2 */}
        <div className="col-md-4" style={{height:'550px'}}>
          <div className="dev-card ">
            <div className="card-bg-img bg-2"></div>
            <div className="card-content p-4">
              <h3 className="card-title">Travelo</h3>
              <p className="card-text">Travilo: Discover, plan, and book unforgettable trips with ease.</p>
              <button className="btn btn-outline-light mt-3">
                <FaEye className="me-2" /> VIEW DETAILS
              </button>
            </div>
          </div>
        </div>

        {/* Card 3 */}
        <div className="col-md-4" style={{height:'550px'}}>
          <div className="dev-card">
            <div className="card-bg-img bg-3"></div>
            <div className="card-content p-4">
              <h3 className="card-title">Versai Academy</h3>
              <p className="card-text">Versai Academy empowers learners with quality education and modern skills.</p>
              <button className="btn btn-outline-light mt-3">
                <FaEye className="me-2" /> VEW DETAILS
              </button>
            </div>
          </div>
        </div>
      </div>


       <div className="row g-4">
        {/* Card 1 */}
        <div className="col-md-4" style={{height:'550px'}}>
          <div className="dev-card">
            <div className="card-bg-img bg-4"></div>
            <div className="card-content p-4">
              <h3 className="card-title">Food Restorent</h3>
              <p className="card-text">Delicious meals, cozy ambiance, fast service – your favorite food destination.</p>
              <button className="btn btn-outline-light mt-3">
                <FaInfoCircle className="me-2" /> NEW DETAILS
              </button>
            </div>
          </div>
        </div>

        {/* Card 2 */}
        <div className="col-md-4" style={{height:'550px'}}>
          <div className="dev-card ">
            <div className="card-bg-img bg-5"></div>
            <div className="card-content p-4">
              <h3 className="card-title">Login Page</h3>
              <p className="card-text">Secure login page for easy access to your personalized dashboard.</p>
              <button className="btn btn-outline-light mt-3">
                <FaEye className="me-2" /> VIEW DETAILS
              </button>
            </div>
          </div>
        </div>

        {/* Card 3 */}
        <div className="col-md-4" style={{height:'550px'}}>
          <div className="dev-card">
            <div className="card-bg-img bg-6"></div>
            <div className="card-content p-4">
              <h3 className="card-title">Mb Hotel</h3>
              <p className="card-text">MB Hotel offers luxury stays, fine dining, and exceptional service.</p>
              <button className="btn btn-outline-light mt-3">
                <FaEye className="me-2" /> VEW DETAILS
              </button>
            </div>
          </div>
        </div>
      </div>

              <div className="btuun1 text-center py-5">
      <button style={{color:'white', backgroundColor:'#f9004d', border:'1px solid #f9004d',  outline:'none', padding:'15px 20px', borderRadius:'10px',fontWeight:'500'}}>VIEW MORE</button>
</div>
</div>
 </div>


 {/* Services */}

 <div id='blog' style={{backgroundColor:'#101010',width:'100%'}}>
<div className="container py-5">
    <div className="col-12 text-center">
      <h1 className='text-white siz2' style={{textAlign:'center', fontWeight:'bold'}}>Project Highlights</h1>
      <p className='py-3' style={{color:'gray',fontSize:'19px'}}>Explore our most impactful and innovative projects, showcasing expert solutions, <br /> creative designs, and successful results across various industries.</p>
    </div>

     <div className="row g-4" >
        {/* Development Card */}
        <div className="col-md-4">
          <div className="pro-card" style={{height:'500px'}}>
            <div className="card-bg-img dev-bg"></div>
            <div className="card-overlay"></div>
            <div className="card-body p-4 text-center">
            
              <h3 className="card-title">Fast Spring Pay Payment Gateway Integration</h3>
              <p className="card-subtitle">Integrated Fast Spring Pay for seamless, secure, and instant online transactions, enhancing user experience and boosting e-commerce conversion rates effectively.</p>
              <div className="d-flex justify-content-center py-3">
             <a href="https://fastspringpay.tech" style={{textDecoration:'none'}}> <button className="btn btn-card mt-3">
                Explore More <span className="btn-arrow">→</span>
              </button></a>
              </div>
            </div>
          </div>
        </div>

        {/* Mongoament Card */}
        <div className="col-md-4" >
          <div className="pro-card" style={{height:'500px'}}>
            <div className="card-bg-img mongo-bg"></div>
            <div className="card-overlay"></div>
            <div className="card-body p-4 text-center">
           
              <h3 className="card-title">Travel Booking Platform UI/UX Revamp</h3>
              <p className="card-subtitle">Revamped UI/UX for travel booking platform, enhancing user journey with intuitive navigation, faster booking process, and modern responsive design.</p>
              <div className="d-flex justify-content-center py-3">
             <a href="https://afraj-traveling.netlify.app" style={{textDecoration:'none'}}> <button className="btn btn-card mt-3">
                Explore More <span className="btn-arrow">→</span>
              </button></a>
              </div>
            </div>
          </div>
        </div>

        {/* Design Card */}
        <div className="col-md-4" >
          <div className="pro-card" style={{height:'500px'}}>
            <div className="card-bg-img design-bg"></div>
            <div className="card-overlay"></div>
            <div className="card-body p-4 text-center">
           
              <h3 className="card-title">Educational LMS Portal for Versai Academy</h3>
              <p className="card-subtitle">Developed a dynamic LMS portal for Versai Academy with interactive courses, progress tracking, secure login, and mobile-friendly responsive design.</p>
              <div className="d-flex justify-content-center py-3">
              <a href="https://www.versaiacademy.in/index.htm" style={{textDecoration:'none'}}><button className="btn btn-card mt-3">
                Explore More <span className="btn-arrow">→</span>
              </button></a>   
              </div>
            </div>
          </div>
        </div>
      </div>

</div>
 </div>


{/* Contact */}
<div id='contatct' style={{backgroundColor:'#101010',width:'100%'}}>

  <div className="container py-5">
      <div className="row g-5 align-items-center">
          {/* First Column - Content and Form */}
          <div className="col-lg-6">
            <div className="contact-content">
              <h1 className="display-5 fw-bold mb-4 animate__animated animate__fadeInDown text-white">Hire Me.</h1>
              <p className="lead mb-5 animate__animated animate__fadeIn animate__delay-1s text-gray" style={{fontWeight:'400'}}>
                I am available for freelance work. Connect with me via phone:<br />
                <strong className='text-white'>9358337104</strong> or email: <strong className='text-white'>fajukhan07895@gmail.com</strong>
              </p>
            </div>

            <form action="https://api.web3forms.com/submit" method="POST" onSubmit={handleSubmit} className="contact-form animate__animated animate__fadeIn animate__delay-2s">
              <div className="mb-4">
                <input type="hidden" name="access_key" value="YOUR_ACCESS_KEY_HERE"/>
                <input 
                  type="text" 
                  className="form-control form-control-lg" 
                  placeholder="Your Name *" 
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required 
                />
              </div>
              <div className="mb-4">
                <input 
                  type="email" 
                  className="form-control form-control-lg" 
                  placeholder="Your email *" 
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required 
                />
              </div>
              <div className="mb-4">
                <input 
                  type="text" 
                  className="form-control form-control-lg" 
                  placeholder="Write a Subject" 
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                />
              </div>
              <div className="mb-4">
                <textarea 
                  className="form-control form-control-lg" 
                  rows="5" 
                  placeholder="Your Message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                ></textarea>
              </div>
              <button 
                type="submit" 
                className="btn btn-submit btn-lg w-50 py-2"
              >
                SUBMIT
              </button>
            </form>
          </div>

          {/* Second Column - Image */}
          <div className="col-lg-6 d-none d-lg-block">
            
            <div className="contact-image-wrapper animate__animated animate__fadeInRight">
              <div className="contact-image">
        
                  <img 
             src={img42} alt="img1"
              className="img-fluid"
             style={{borderRadius:'10px', height:'800px'}}
            />
         
              </div>
            </div>
          </div>
        </div>
    

  </div>

</div>


{/* footer */}
<div style={{backgroundColor: '#191919', width: '100%'}}>
  <div className="container py-4 py-md-5">
    <div className="row align-items-center text-center text-md-start">
      {/* First Column - Logo */}
      <div className="col-lg-4 col-md-6 mb-4 mb-md-0">
        <div className="footer-logo d-flex justify-content-center justify-content-md-start">
           {/* Logo/Brand */}
      <a className="navbar-brand" href="/">
        <img className="img-fluid" src={img75} alt="img1" style={{ width: '80px', borderRadius:'50px', position:'relative'}} />
  
      </a>
        </div>
      </div>

      {/* Second Column - Social Icons */}
      <div className="col-lg-4 col-md-6 mb-4 mb-md-0">
        <div className="social-icons-wrapper d-flex justify-content-center gap-4">
          <a href="https://www.youtube.com/" className="social-icon text-black fs-3">
            <FaYoutube />
          </a>
          <a href="https://www.linkedin.com/in/afraj-khan-b05331290?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app" className="social-icon text-black fs-5">
            <FaLinkedin />
          </a>
          <a href="https://www.instagram.com/_faju_bhalim_?igsh=MTNna3I3Z3pxZHZldw==" className="social-icon text-black fs-5">
          <FaInstagramSquare />
          </a>
          <a href="https://myaccount.google.com/?hl=en&utm_source=OGB&utm_medium=act&gar=WzEyMF0" className="social-icon text-black fs-5">
           <MdOutgoingMail />
          </a>
        </div>
      </div>

      {/* Third Column - Copyright */}
      <div className="col-lg-4 col-md-12">
        <div className="copyright-text text-center text-md-end">
          <p className="mb-0 text-gray">
            Copyright © {new Date().getFullYear()} Rainbow-Themes. All Rights Reserved.
          </p>
        </div>
      </div>
    </div>
  </div>
</div>

   
  </div>
  )
}
export default Home;




