import React from "react"
import {Link} from "react-router-dom"
import { FaArrowRight } from "react-icons/fa";
import Banner from "../assets/Images/banner.mp4";
import HighlightText from "../components/core/HomePage/HighlightText";
import CTAButton from "../components/core/HomePage/Button"
import CodeBlocks from "../components/core/HomePage/CodeBLocks"
import LearningLangauageSection from "../components/core/HomePage/LearningLanguageSection";
import TimelineSection from "../components/core/HomePage/TimelineSection";
import InstructorSection from "../components/core/HomePage/instructionSection";
import Footer from "../components/common/Footer"
import ExploreMore from "../components/core/HomePage/ExploreMore";

const Home = ()=>{
    return (
        <div>
            {/* {section1} */}
            <div className="relative mx-auto flex flex-col w-11/12 max-w-maxContent items-center text-white justify-between">
                <Link to = {"/signup"}>
                {/* using group on hovering chillder parent background colow will change */}
                 <div className="group mt-16 p-1 mx-auto rounded-full bg-richblack-800 font-bold transition-all duration-200 hover:scale-95 w-fit">
                    <div className="flex flex-row items-center gap-2 rounded-full px-10 py-[5px] transition-all duration-200 group-hover:bg-richblack-900">
                        <p>Become an Instructor</p>
                        <FaArrowRight />
                    </div>
                  </div>
             </Link>

                <div className="text-center text-4xl font-semibold mt-7">
                    Empower YOur Future with 
                    <HighlightText text={"Coding Skills"}/>
                </div>

                <div className="mt-4 w-[90%] text-center text-lg font-bold text-richblack-300 ">
                    With Our Online Coding course, you can learn at your own pace.from anywhere in the world,and get 
                    access to a wealth of resources including hands-on projects, quizzes, and a community of learners.

                </div>

                <div className="flex flex-row gap-7 mt-8">
                    {/* cta call to action */}
                    <CTAButton active={true} linkto={'/signup'}>Learn More</CTAButton>
                     <CTAButton active={false} linkto={'/login'}>Book a Demo</CTAButton>

                </div >

            <div className="mx-3 my-12 shadow-blue-200" >
                <video muted loop autoPlay>
                    <source src ={Banner} type="video/mp4"/>
                
                </video>

            </div>


            {/* codesection1 */}

            <div>
                <CodeBlocks 
                 position={"lg:flex-row"}
                 heading={
                    <div className="text-4xl font-semibold">
                        Unlock Your
                        <HighlightText text="coding potential"></HighlightText>
                        with our online course


                    </div>

                 }
                 subheading={
                    "Our courses are designed and taught by industry experts who have years of experience "
                 
                 }
                 ctabtn1={{
                    btnText:"try it yourself",
                    linkto:"/signup",
                    active:true,
                 }}
                 
                 ctabtn2={{
                       btnText:"learn more",
                    linkto:"/login",
                    active:false,

                 }}

                 codeblock={`<<!DOCTYPE html>\n<html>\n<head>\n<title>Example</title>\n<linkrel=""stylesheet`}
                codeColor={"text-yellow-25"}

                 ></CodeBlocks>

            </div>

            {/* code section2 */}
             <div>
                <CodeBlocks 
                 position={"lg:flex-row-reverse"}
                 heading={
                    <div className="text-4xl font-semibold">
                        Unlock Your
                        <HighlightText text="coding potential"></HighlightText>
                        with our online course
                    </div>

                 }
                 subheading={
                    "Our courses are designed and taught by industry experts who have years of experience "

                 }
                 ctabtn1={{
                    btnText:"try it yourself",
                    linkto:"/signup",
                    active:true,
                 }}
                 
                 ctabtn2={{
                   btnText:"learn more",
                    linkto:"/login",
                    active:false,

                 }}

                 codeblock={`<<!DOCTYPE html>\n<html>\n<head>\n<title>Example</title>\n<linkrel=""stylesheet`}
                codeColor={"text-yellow-25"}

                 ></CodeBlocks>

            </div>
            <ExploreMore/>
           </div>

            {/* section2 */}
            <div className="bg-pure-greys-5 text-richblack-700">
                <div className="homepage_bg h-[310px]">
                    <div className="w-11/12 max-w-maxContent flex flex-col items-center justify-between gap-5 mx-auto">
                        <div className="h-[150px]"></div>
                        <div className="flex flex-row gap-7 text-white">
                        <CTAButton active={true} linkto={"/signup"}>
                        <div className="flex items-center gap-3">
                            Explore for Catalog
                             <FaArrowRight></FaArrowRight>
                             </div>

                        </CTAButton>
                        
                    <CTAButton active ={false} linkto={"/signup"}>
                        <div> Learn more</div>
                   </CTAButton>
                    
                   </div>
                </div>
                  </div>

                  
             <div className="mx-auto w-11/12 max-w-maxContent flex flex-col items-center justify-between gap-8 " >
              <div className="flex flex-row gap-5 mb-10 mt-[95px]">
                <div className="text-4xl font-semibold w-[45%]">
                    Get the Skills you need for a
                <HighlightText text={"Job that is in demand"}></HighlightText>
                </div>

                <div className="flex flex-col gap-10 w-[40%] items-start">
                 <div className="text-[16px]">
                    The modern StudyNotion is the dictates its own terms.Today,to be a competitive specialist requires more than professional skills.

                    </div>   

                    <CTAButton active ={true} linkto={"/signUp"}>
                    <div>Learn more</div>
                    </CTAButton>

                    
                </div>
              </div>

              <TimelineSection/>

                <LearningLangauageSection/>
             </div>
                 

               

            </div>
             
            {/* section3 */}
 
         <div className="mx-auto w-11/12 max-w-maxContent flex flex-col items-center justify-between gap-8 first-letter bg-richblack-900 text-white " >
          <InstructorSection/>

          <h2 className="text-center text-4xl font-semibold mt-10">
            review from Other Learner
          </h2>
          {/* review Slider here */}
         </div>

         {/* Footer */}

         {/* <Footer/> */}


        
            {/* section4 */}

        
               
               </div> )

}

export default Home;



