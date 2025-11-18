import ConsultationForm from "./components/home/ConsultationForm";
import FAQSection from "./sections/home/FaqSection";
import HeroText from "./sections/home/HeroText";
import Locations from "./sections/home/Locations";
import Services from "./sections/home/Services";
import Testimonials from "./sections/home/Testimonials";
import WhoWeAre from "./sections/home/WhoWeAre";
import WhyChooseUs from "./sections/home/WhyChooseUs";
import RollingText from './components/RollingText'
import AnimatedTestimonials from "./components/AnimatedTestimonials";
import Link from "next/link";
export default function HomePage() {
  
  return (
    <div>
    <div className="new-banner">
    <div className="overlay-box">
    <div className="overlay-box-left">
    <h3>Transform Your Bathroom Into a <span>
    <RollingText/>
     </span></h3>
{/* <h4>Expert Bathroom Refurbishment Services You Can Trust</h4> */}
{/* <p>Welcome to our world of bathroom remodels! We are more than just a bathroom remodeler; we are your collaborators in creating the bathroom of your dreams. Say goodbye to old places and hello to comfort and style!</p> */}
<Link href="/contact">

  <button >Contact Us</button>
</Link>
    </div>
        <div className="overlay-box-right">

    </div>
    </div>

    </div>
   
      {/* <section
        className="relative bg-cover bg-center bg-no-repeat mt-[8vh] "
        style={{ backgroundImage: "url('/hero.png')" }}
      >
        <div className="bg-newNavyBlue text-white bg-opacity-60 w-full  pt-[80px]  px-[4vw] pt-[4vh] pb-[12vh]">
          <h1 className="text-3xl md:text-5xl font-light leading-snug text-center">
            Transform Your Bathroom Into a Modern Sanctuary
          </h1>
          <br/>
          <br/>
          <div className="w-full h-full flex flex-col lg:flex-row justify-between items-center">
            <HeroText />
            <ConsultationForm />
          </div>
        </div>
   <div style={{marginTop:'20px'}}>
    
        <WhyChooseUs />
      
   </div>

      </section> */}
      {/* <div className="h-[46vh] md:h-[30vh] bg-white"></div> */}
       
      {/* <WhoWeAre /> */}
        {/* <WhyChooseUs /> */}

      <div className="who-we-are" >
 <div className="who-we-are-left" >
<img src="/b2.jpg"/>
      </div>
       <div className="who-we-are-right">
<h4 className="text-sm font-semibold text-gray-600 uppercase text-[#6293EE]" >
          Who We Are
        </h4>
        <h2 className="text-3xl font-bold text-gray-800">
          An Experienced & Reliable Team
        </h2>
        <p className="text-gray-600 text-lg">
         Oaklawn Bathroom Remodel Pros is a team of skilled and dependable
          professionals committed to renovating bathrooms with accuracy, beauty,
          and care. With years of industry experience, we bring together
          professional designers, craftspeople, and project managers who will
          collaborate with you to bring your vision to reality.
          <br /> We take pride in our clear communication, attention to detail,
          and strong commitment to quality, which ensures that each project is
          done on time, under budget, and to your entire satisfaction. When you
          hire us, you&apos;re not just hiring a remodelling company; you&apos;re working
          with a team that values trust, craftsmanship, and your comfort at all
          times.
        </p>
         <section className="seo-links text-sm text-gray-700 mt-12 px-6 max-w-4xl mx-auto">
       <p className="text-gray-600 text-lg">
          For expert{' '}
          <a
            href="https://www.bathroomremodelingdelaware.com/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-blue-600 underline"
          >
            bathroom remodeling
          </a>{' '}
          services, explore top-rated professionals in Delaware. You can also find trusted{' '}
          <a
            href="https://www.lakewoodkitchenandbathremodeling.com/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-blue-600 underline"
          >
            bathroom remodeling
          </a>{' '}
          experts in Lakewood or{' '}
          <a
            href="https://www.picoriverakitchenandbathremodeling.com/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-blue-600 underline"
          >
            bathroom remodeling
          </a>{' '}
          specialists in Pico Rivera. Homeowners near Pomona can check{' '}
          <a
            href="https://www.pomonakitchenandbathremodeling.com/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-blue-600 underline"
          >
            bathroom remodeling
          </a>{' '}
          solutions, and if you’re looking to upgrade your shower area, explore{' '}
          <a
            href="https://www.hammondbathremodel.com/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-blue-600 underline"
          >
            Shower Remodel
          </a>{' '}
          services for a modern, stylish look.
          also consider:
          
           <a
            href="https://www.santeekitchenremodeling.com"
            target="_blank"
            rel="noopener noreferrer"
            className="text-blue-600 underline"
          >
            Lighting Installations,
          </a>{' '}
           <a
            href="https://www.winthropbathroomremodeling.com/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-blue-600 underline"
          >
           bathroom remodeler,
          </a>{' '}
           <a
            href="https://tilerstweedheads.com/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-blue-600 underline"
          >
             Tilers Tweed heads.
          </a>{' '}
        </p>
      </section>
      
      </div>
      </div>
      <div className="WhyChooseUs-div">
      <h3> Why Choose <span>Us?</span></h3>
      <br/>
      <br/>
<div className="why-boxs">
<div className="why-box">
<div className="why-box-circle">
<img src="./icon1.png"/>
</div>
<h4>Licensed & Insured</h4>
</div>
<div className="why-box">
<div className="why-box-circle">
<img src="./icon2.png"/>

</div>
<h4>Reliable</h4>
</div>
<div className="why-box">
<div className="why-box-circle">
<img src="./icon3.png"/>

</div>
<h4>High-quality products</h4>
</div>
<div className="why-box">
<div className="why-box-circle">
<img src="./icon4.png"/>

</div>
<h4>Free quote</h4>
</div>
</div>
      </div>
      <Services />
      {/* <Testimonials /> */}
      <div className="test-heading">
<h3>Our Clients <span>Speack for Us</span></h3>
      </div>
      <div className="test-div">

      <AnimatedTestimonials/>
      </div>
      <Locations />
      <FAQSection />
      <div className="form-div">
         <div className="form-div-over">
      <div className="form-set">
      <h3>

Book Free Consultation
      </h3>
      <p>

Get expert advice and a custom quote in minutes.
      </p>
      <br/>
      <br/>
  
      <label>Name</label>
      <input placeholder="Enter Your Name"/>
         <br/>
      <label>Email Address</label>
      <input placeholder="Enter Your Email"/>
         <br/>
      <label>Phone Number</label>
      <input placeholder="Enter Your Phone Number"/>
         <br/>
      <label>Service Needed</label>
      <input placeholder="Enter Your Service Needed"/>
         <br/>
      <button>Submit</button>
      
      </div>

      </div>

      </div>
    </div>
  );
}
