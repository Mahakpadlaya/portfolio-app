import React from 'react';
import powered from '../components/images/powered.jpeg'
import grocery from '../components/images/grocery.jpeg'
import student from '../components/images/student.jpeg'

import { HiOutlineExternalLink } from "react-icons/hi";

const OurWork = () => {
    return (
        <>
            <section id='ourwork'>
                <div className="text-center pt-1 mt-5 sm:mt-6 md:mt-8 lg:mt-8">
                    <span className=' px-5 py-3 border-2  text-cyan-700 border-cyan-700 rounded font-semibold text-2xl sm:text-3xl md:text-4xl lg:text-4xl'>Our Work</span>
                </div>
                <div className="border-0 mt-16 sm:mt-8 md:mt-10 lg:mt-10 overflow-hidden p-4 flex flex-col sm:flex-col md:flex-row lg:flex-row items-center gap-4">
                    {/* Left Side: Project Image */}
                    <div className="w-full sm:w-full  md:w-1/2 lg:w-1/2">
                        <img
                            src={powered}
                            alt="Project"
                            className=" w-full h-64 sm:w-3/4 sm:h-96 transition ease-in-out delay-75 hover:scale-110 cursor-pointer  md:w-3/4 md:h-96  lg:w-3/4 lg:h-96 rounded-lg object-cover"
                        />
                    </div>
                    {/* Right Side: Project Details */}
                    <div className="w-full sm:w-full   md:w-1/2 lg:w-1/2 flex flex-col">
                        {/* Live Project Link */}
                        {/* <a
                            href="https://vensero-detailing.vercel.app/"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-blue-600  flex items-center font-bold mb-2 hover:underline"
                        >
                            View Live Project <span className='ml-1'><HiOutlineExternalLink /></span>
                        </a> */}
                        {/* Project Name */}
                        <h2 className="text-xl sm:text-2xl md:text-3xl lg:text-3xl font-bold mb-2">
                            AI Powered Code Optimizer – OptiByteX
                        </h2>
                        {/* Project Description */}
                        <p className="text-gray-700 text-sm sm:text-base md:text-lg lg:text-lg mb-4">
                            AI-powered VS Code extension built using Python that enhances code quality by providing intelligent suggestions, generating
                            documentation, and improving maintainability.
                            Added real-time code improvements and suggestions directly inside VS Code for a smoother developer experience.
                        </p>
                        {/* Technologies Used */}
                        <div className="flex flex-wrap gap-2">
                            <span className="bg-gray-200 text-gray-800 text-xs sm:text-sm md:text-base lg:text-base px-2 py-1 rounded">
                                #python
                            </span>
                            <span className="bg-gray-200 text-gray-800 text-xs sm:text-sm md:text-base lg:text-base px-2 py-1 rounded">
                                #openAi
                            </span>

                            {/* Add more technology tags as needed */}
                            <span className="bg-gray-200 text-gray-800 text-xs sm:text-sm md:text-base lg:text-base px-2 py-1 rounded">
                                #api
                            </span>
                            <span className="bg-gray-200 text-gray-800 text-xs sm:text-sm md:text-base lg:text-base px-2 py-1 rounded">
                                #VSCode Extension API
                            </span>

                        </div>
                    </div>
                </div>

                {/* // { Project section-2} */}

                <div className="border-0 mt-12 sm:mt-4 md:mt-0 lg:mt-0 overflow-hidden p-4 flex flex-col-reverse sm:flex-col-reverse md:flex-row lg:flex-row items-center gap-4">
                    {/* Left Side: Project Details (Content) */}
                    <div className="w-full sm:w-full md:w-45% lg:w-40%  flex flex-col justify-center pl-0 sm:pl-0 md:pl-6 lg:pl-7">
                        {/* Live Project Link */}
                        {/* <a
                            href="https://foodyyyygo.netlify.app/"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-blue-600 flex items-center font-bold mb-2 hover:underline"
                        >
                            View Live Project <span className='ml-1'><HiOutlineExternalLink /></span>
                        </a> */}
                        {/* Project Name */}
                        <h2 className="text-xl sm:text-2xl md:text-3xl lg:text-3xl font-bold mb-2">
                            Student Management Portal
                        </h2>
                        {/* Project Description */}
                        <p className="text-gray-700 text-sm sm:text-base md:text-lg lg:text-lg mb-4">
                            Web Based application for managing student databases with CRUD operations Deleting, Updating, Adding and
                            getting data of a studentIncludes a clean and user-friendly UI for efficiently handling records and Databases.
                        </p>
                        {/* Technologies Used */}
                        <div className="flex flex-wrap gap-2">
                            <span className="bg-gray-200 text-gray-800 text-xs sm:text-sm md:text-base lg:text-base px-2 py-1 rounded">
                                #html
                            </span>
                            <span className="bg-gray-200 text-gray-800 text-xs sm:text-sm md:text-base lg:text-base px-2 py-1 rounded">
                                #css
                            </span>
                            <span className="bg-gray-200 text-gray-800 text-xs sm:text-sm md:text-base lg:text-base px-2 py-1 rounded">
                                #fastAPI
                            </span>
                            <span className="bg-gray-200 text-gray-800 text-xs sm:text-sm md:text-base lg:text-base px-2 py-1 rounded">
                                #mysqi
                            </span>

                        </div>
                    </div>

                    {/* Right Side: Project Image */}
                    <div className="w-full sm:w-full md:w-45% lg:w-40%  flex justify-end items-center">
                        <img
                            src={student}
                            alt="Project"
                            className="w-full h-64 sm:w-3/4 sm:h-96 md:w-3/4 md:h-96 lg:w-3/4 lg:h-96 rounded-lg object-cover  transition ease-in-out delay-75 hover:scale-110 cursor-pointer"
                        />
                    </div>
                </div>


                {/* Project Section-3 */}

                <div className="border-0 mt-12 sm:mt-4 md:mt-0 lg:mt-0  overflow-hidden p-4 flex flex-col sm:flex-col md:flex-row lg:flex-row items-center gap-4">
                    {/* Left Side: Project Image */}
                    <div className="w-full sm:w-full  md:w-1/2 lg:w-1/2">
                        <img
                            src={grocery}
                            alt="Project"
                            className=" w-full h-64 sm:w-3/4 sm:h-96 transition ease-in-out delay-75 hover:scale-110 cursor-pointer  md:w-3/4 md:h-96  lg:w-3/4 lg:h-96 rounded-lg object-cover"
                        />
                    </div>
                    {/* Right Side: Project Details */}
                    <div className="w-full sm:w-full  md:w-1/2 lg:w-1/2 flex flex-col">
                        {/* Live Project Link */}
                        {/* <a
                            href="https://hireeehub.netlify.app/"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-blue-600 flex items-center font-bold mb-2 hover:underline"
                        >
                            View Live Project <span className='ml-1'><HiOutlineExternalLink /></span>
                        </a> */}
                        {/* Project Name */}
                        <h2 className="text-xl sm:text-2xl md:text-3xl lg:text-3xl font-bold mb-2">
                            Grocery Management System
                        </h2>
                        {/* Project Description */}
                        <p className="text-gray-700 text-sm sm:text-base md:text-lg lg:text-lg mb-4">
                            Implemented a Recommendations System based on apriori algorithm that suggest user Grocery based on their previous
                            Purchases.  Designed the system to efficiently manage inventory data and generate insights using data analysis techniques.
                        </p>
                        {/* Technologies Used */}
                        <div className="flex flex-wrap gap-2">

                            {/* Add more technology tags as needed */}
                            <span className="bg-gray-200 text-gray-800 text-xs sm:text-sm md:text-base lg:text-base px-2 py-1 rounded">
                                #python
                            </span>
                            <span className="bg-gray-200 text-gray-800 text-xs sm:text-sm md:text-base lg:text-base px-2 py-1 rounded">
                                #pandas
                            </span>
                            <span className="bg-gray-200 text-gray-800 text-xs sm:text-sm md:text-base lg:text-base px-2 py-1 rounded">
                                #numpy
                            </span>


                        </div>
                    </div>
                </div>

            </section>

        </>
    );
};

export default OurWork;