import React, { useState, useEffect } from 'react';
import CareerStyle from '../../Style/CareerStyle.module.css';
import CommonStyle from '../../Style/CommonStyle.module.css';
import Container from 'react-bootstrap/Container';
import { Link } from 'react-router-dom';
import Accordion from "react-bootstrap/Accordion";
import careerLogo from "../../../assets/images/careerLogo.svg"; 

const CareerList = () => {
  
  return (
     <section className={'lightGrayBg jobList ' + CareerStyle.jobList + ' ' + CommonStyle.spaceTB}>
        <Container className={'containerBoxed'}>
            <div className={'whiteBg applyOnlineBlock ' + CareerStyle.jobListBlock}>
                <div className="row topFilter align-items-center">
                    <div className="col-lg-5">
                        <div className={'text-start ' + CommonStyle.titleBlock}>
                            <h2 className='textBlack'>Job Vacancies</h2>
                        </div>
                    </div>
                    <div className="col-lg-7">
                        <div className={CommonStyle.filterSelect}>
                            <select name="schoolsSelect" id="schoolsSelect" className="form-select">
                                <option>All Schools</option>
                                <option>Schools</option>
                            </select>
                            <select name="postsSelect" id="postsSelect" className="form-select">
                                <option>All Posts</option>
                                <option>Posts</option>
                            </select>
                            <select name="jobSelect" id="jobSelect" className="form-select">
                                <option>All Job Titles</option>
                                <option>Job Titles</option>
                            </select>
                        </div>
                    </div>
                </div>
                <div className={CareerStyle.jobListGroup}>
                    <div className={CareerStyle.info}><img className="img-fluid" src={careerLogo} alt="CVs" />CVs may also be considered for future vacancies, other than those published here. To send your updated CV to us <Link to='/career/career-detail'>Click Here</Link>.</div>

                    <div className={'accordionjobList ' + CareerStyle.accordionjobList}>
                        <Accordion defaultActiveKey="">
                            <Accordion.Item eventKey="0">
                                <Accordion.Header>
                                    <div className="jobName">BBPS Gadarwara</div>
                                    <div className="jobInfo"><strong>Job Title :</strong> Counsellor | <strong>Experience Required :</strong> 2-3 Year | <strong>Closing Date :</strong> 12-02-2026</div>
                                    <div className={'btn buttonJobDetail ' + CommonStyle.buttonLine}>
                                        <span>View Details</span>
                                    </div>
                                </Accordion.Header>
                                <Accordion.Body>
                                    <div className="jobGroup">
                                        <h3>Job Description</h3>
                                        <p>School counselors work in educational settings, providing direct support to students and collaborating with staff and families.They may also engage in community outreach to connect students with additional resources. School Counselors play a crucial role in the development of students, providing them with academic, career, college access/affordability/admission, and social-emotional competencies.</p>
                                    </div>
                                    <div className="jobGroup">
                                        <h3>Key Responsibilities</h3>
                                        <ol>
                                            <li>Provide individual and group counseling to students facing academic, social, or emotional challenges. This includes listening to students' concerns and offering guidance to help them resolve issues. </li>
                                            <li>Develop and implement school counseling programs that promote students' academic and personal growth. This includes creating workshops and seminars on topics such as bullying, drug abuse, and peer pressure. </li>
                                            <li>Work closely with teachers, parents, and school administrators to create a supportive environment for students. This involves coordinating with other professionals to address students' needs effectively. </li>
                                            <li>Provide immediate support during crisis situations, helping students navigate emergencies or conflicts. This may involve mediating disputes or referring students to external mental health resources. </li>
                                            <li>Track students' academic performance and behavior, identifying those who may need additional support. Counselors help set realistic academic and career goals for students. </li>
                                            <li>Advocate for students' rights and needs within the school system, ensuring they have access to necessary resources and support. </li>
                                        </ol>
                                    </div>
                                    <div className="jobGroup">
                                        <h3>Qualifications and Experience:</h3>
                                        <ol>
                                            <li>Essential Qualification: Master’s degree in Psychology.</li>
                                            <li>Desirable Qualification: Diploma in Guidance and Counselling.</li>
                                            <li>Experience: Minimum of 2- 3 years’ experience preferred as a School Counsellor. Strong organizational, communication, and interpersonal skills.</li>
                                            <li>Familiarity with school systems, compliance procedures, and government regulations.</li>
                                            <li>Proficiency in IT.</li>
                                        </ol>
                                    </div>
                                    <div className="jobGroup">
                                        <h3>Instructions</h3>
                                        <p>Please upload your latest resume in PDF format</p>
                                        
                                        <Link to='/career/career-detail' className={'btn  ' + CommonStyle.jobButton}>
                                            <span>Apply Now</span>
                                        </Link>
                                    </div>
                                </Accordion.Body>
                            </Accordion.Item>
                            <Accordion.Item eventKey="1">
                                <Accordion.Header>
                                    <div className="jobName">Child Education Society</div>
                                    <div className="jobInfo"><strong>Job Title :</strong> Social Science | <strong>Experience Required :</strong> 3+ Year | <strong>Closing Date :</strong> 28-02-2026</div>
                                    <div className={'btn buttonJobDetail ' + CommonStyle.buttonLine}>
                                        <span>View Details</span>
                                    </div>
                                </Accordion.Header>
                                <Accordion.Body>
                                    <div className="jobGroup">
                                        <h3>Job Description</h3>
                                        <p>School counselors work in educational settings, providing direct support to students and collaborating with staff and families.They may also engage in community outreach to connect students with additional resources. School Counselors play a crucial role in the development of students, providing them with academic, career, college access/affordability/admission, and social-emotional competencies.</p>
                                    </div>
                                    <div className="jobGroup">
                                        <h3>Key Responsibilities</h3>
                                        <ol>
                                            <li>Provide individual and group counseling to students facing academic, social, or emotional challenges. This includes listening to students' concerns and offering guidance to help them resolve issues. </li>
                                            <li>Develop and implement school counseling programs that promote students' academic and personal growth. This includes creating workshops and seminars on topics such as bullying, drug abuse, and peer pressure. </li>
                                            <li>Work closely with teachers, parents, and school administrators to create a supportive environment for students. This involves coordinating with other professionals to address students' needs effectively. </li>
                                            <li>Provide immediate support during crisis situations, helping students navigate emergencies or conflicts. This may involve mediating disputes or referring students to external mental health resources. </li>
                                            <li>Track students' academic performance and behavior, identifying those who may need additional support. Counselors help set realistic academic and career goals for students. </li>
                                            <li>Advocate for students' rights and needs within the school system, ensuring they have access to necessary resources and support. </li>
                                        </ol>
                                    </div>
                                    <div className="jobGroup">
                                        <h3>Qualifications and Experience:</h3>
                                        <ol>
                                            <li>Essential Qualification: Master’s degree in Psychology.</li>
                                            <li>Desirable Qualification: Diploma in Guidance and Counselling.</li>
                                            <li>Experience: Minimum of 2- 3 years’ experience preferred as a School Counsellor. Strong organizational, communication, and interpersonal skills.</li>
                                            <li>Familiarity with school systems, compliance procedures, and government regulations.</li>
                                            <li>Proficiency in IT.</li>
                                        </ol>
                                    </div>
                                    <div className="jobGroup">
                                        <h3>Instructions</h3>
                                        <p>Please upload your latest resume in PDF format</p>
                                        
                                        <Link to='/career/career-detail' className={'btn  ' + CommonStyle.jobButton}>
                                            <span>Apply Now</span>
                                        </Link>
                                    </div>
                                </Accordion.Body>
                            </Accordion.Item>
                            <Accordion.Item eventKey="2">
                                <Accordion.Header>
                                    <div className="jobName">BBPS Kudgi</div>
                                    <div className="jobInfo"><strong>Job Title :</strong> Social Science | <strong>Experience Required :</strong> 3+ Year | <strong>Closing Date :</strong> 18-02-2026</div>
                                    <div className={'btn buttonJobDetail ' + CommonStyle.buttonLine}>
                                        <span>View Details</span>
                                    </div>
                                </Accordion.Header>
                                <Accordion.Body>
                                    <div className="jobGroup">
                                        <h3>Job Description</h3>
                                        <p>School counselors work in educational settings, providing direct support to students and collaborating with staff and families.They may also engage in community outreach to connect students with additional resources. School Counselors play a crucial role in the development of students, providing them with academic, career, college access/affordability/admission, and social-emotional competencies.</p>
                                    </div>
                                    <div className="jobGroup">
                                        <h3>Key Responsibilities</h3>
                                        <ol>
                                            <li>Provide individual and group counseling to students facing academic, social, or emotional challenges. This includes listening to students' concerns and offering guidance to help them resolve issues. </li>
                                            <li>Develop and implement school counseling programs that promote students' academic and personal growth. This includes creating workshops and seminars on topics such as bullying, drug abuse, and peer pressure. </li>
                                            <li>Work closely with teachers, parents, and school administrators to create a supportive environment for students. This involves coordinating with other professionals to address students' needs effectively. </li>
                                            <li>Provide immediate support during crisis situations, helping students navigate emergencies or conflicts. This may involve mediating disputes or referring students to external mental health resources. </li>
                                            <li>Track students' academic performance and behavior, identifying those who may need additional support. Counselors help set realistic academic and career goals for students. </li>
                                            <li>Advocate for students' rights and needs within the school system, ensuring they have access to necessary resources and support. </li>
                                        </ol>
                                    </div>
                                    <div className="jobGroup">
                                        <h3>Qualifications and Experience:</h3>
                                        <ol>
                                            <li>Essential Qualification: Master’s degree in Psychology.</li>
                                            <li>Desirable Qualification: Diploma in Guidance and Counselling.</li>
                                            <li>Experience: Minimum of 2- 3 years’ experience preferred as a School Counsellor. Strong organizational, communication, and interpersonal skills.</li>
                                            <li>Familiarity with school systems, compliance procedures, and government regulations.</li>
                                            <li>Proficiency in IT.</li>
                                        </ol>
                                    </div>
                                    <div className="jobGroup">
                                        <h3>Instructions</h3>
                                        <p>Please upload your latest resume in PDF format</p>
                                        
                                        <Link to='/career/career-detail' className={'btn  ' + CommonStyle.jobButton}>
                                            <span>Apply Now</span>
                                        </Link>
                                    </div>
                                </Accordion.Body>
                            </Accordion.Item>
                        </Accordion>
                    </div>
                </div>
            </div>
        </Container>    
    </section>
    );
};
export default CareerList;