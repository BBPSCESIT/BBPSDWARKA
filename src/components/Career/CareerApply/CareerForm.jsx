import React, { useState, useEffect } from 'react';
import CareerStyle from '../../Style/CareerStyle.module.css';
import CommonStyle from '../../Style/CommonStyle.module.css';
import Container from 'react-bootstrap/Container';
import careerLogo from "../../../assets/images/careerLogo.svg"; 
import { Link } from 'react-router-dom';

const CareerForm = () => {
  
  return (
     <section className={'lightGrayBg jobForm ' + CareerStyle.jobForm + ' ' + CommonStyle.spaceTB}>
        <Container className={'containerBoxed'}>
             <div className={'whiteBg careerForm ' + CareerStyle.careerForm}>
                <div className={'text-start ' + CommonStyle.titleBlock + ' ' + CareerStyle.titleBlock}>
                    <h2 className='textBlack'>BBPS Gadarwara</h2>
                    <Link to='/career' className={'btn btnPrimary ' + CommonStyle.buttonLine + ' ' + CareerStyle.goBack}><span>Go Back</span></Link>
                </div>
                <div className={CareerStyle.jobListGroup}>
                    <div className={'careerFormGroup ' + CareerStyle.careerFormGroup}>
                        <div className="formBlock">
                           <div className="formTitle">
                                <h3>Application Form</h3>
                                <p>Fill this form and send it to us</p>
                            </div>
                            <form className="formTheme">
                                <div className="row">
                                    <div className="col-lg-4 col-md-6">
                                    <div className="formGroup">
                                        <label htmlFor="fullName">Full Name*</label>
                                        <input
                                        type="text"
                                        id="fullName"
                                        name="full_name"
                                        className="form-control"
                                        required
                                        />
                                    </div>
                                    </div>

                                    <div className="col-lg-4 col-md-6">
                                    <div className="formGroup">
                                        <label htmlFor="emailId">Email-ID*</label>
                                        <input
                                        type="email"
                                        id="emailId"
                                        name="emailId"
                                        className="form-control"
                                        required
                                        />
                                    </div>
                                    </div>

                                    <div className="col-lg-4 col-md-6">
                                    <div className="formGroup">
                                        <label htmlFor="phone">Phone No*</label>
                                        <input
                                        type="text"
                                        id="phone"
                                        name="phone_no"
                                        className="form-control"
                                        required
                                        />
                                    </div>
                                    </div> 

                                    <div className="col-lg-4 col-md-6">
                                    <div className="formGroup">
                                        <label htmlFor="gender">Gender*</label>
                                        <select name="gender" required="">
                                            <option value="">Select Gender</option>
                                            <option value="Male">Male</option>
                                            <option value="Female">Female</option>
                                            <option value="Other">Other</option>
                                        </select>
                                    </div>
                                    </div> 
                                    <div className="col-lg-4 col-md-6">
                                    <div className="formGroup">
                                        <label htmlFor="dob">DOB*</label>
                                        <input
                                        type="date"
                                        id="dob"
                                        name="dob"
                                        className="form-control"
                                        required
                                        />
                                    </div>
                                    </div>
                                    <div className="col-lg-4 col-md-6">
                                    <div className="formGroup">
                                        <label htmlFor="background">Educational & Technical Background</label>
                                        <input
                                        type="text"
                                        id="background"
                                        name="background"
                                        className="form-control"
                                        required
                                        />
                                    </div>
                                    </div>
                                    <div className="col-lg-4 col-md-6">
                                    <div className="formGroup">
                                        <label htmlFor="expereicne">Years of Expereicne*</label>
                                        <input
                                        type="text"
                                        id="expereicne"
                                        name="expereicne"
                                        className="form-control"
                                        required
                                        />
                                    </div>
                                    </div> 

                                    <div className="col-lg-4 col-md-6">
                                    <div className="formGroup">
                                        <label htmlFor="language">Language Known*</label>
                                        <input
                                        type="text"
                                        id="language"
                                        name="language"
                                        className="form-control"
                                        required
                                        />
                                    </div>
                                    </div>

                                    <div className="col-lg-4 col-md-6">
                                    <div className="formGroup">
                                        <label htmlFor="vacancySource">Where did you learn about this vacancy?</label>
                                        
                                        <input
                                        type="text"
                                        id="vacancySource"
                                        name="vacancySource"
                                        list="sourcelist"
                                        className="form-control"
                                        placeholder="Select or type an option"
                                        />

                                        <datalist id="sourcelist">
                                            <option value="Google Search" />
                                            <option value="WhatsApp" />
                                            <option value="LinkedIN" />
                                            <option value="Facebook" />
                                            <option value="Instagram" />
                                            <option value="Youtube" />
                                            <option value="Newspaper or Magazine" />
                                            <option value="Twitter / X" />
                                            <option value="School Website" />
                                            <option value="Friend or Colleague" />
                                            <option value="Alumni Recommendation" />
                                            <option value="Flyer or Brochure" />
                                            <option value="Billboard / Hoarding" />
                                            <option value="Education Fair or Event" />
                                            <option value="Email Newsletter" />
                                            <option value="Parent Referral" />
                                            <option value="Word of Mouth" />
                                            <option value="Radio Advertisement" />
                                            <option value="TV Advertisement" />
                                        </datalist>
                                    </div>
                                    </div>

                                    
                                    <div className="col-md-12">
                                    <div className="formGroup">
                                        <label htmlFor="contact">Are you related anyone working at Bal Bharti Public School? If yes please mention their name & contact details.</label>
                                        <input
                                        type="text"
                                        id="contact"
                                        name="contact"
                                        className="form-control"
                                        required
                                        />
                                    </div>
                                    </div>

                                    <div className="col-md-12">
                                    <div className="formGroup">
                                        <label htmlFor="refereed">In case you have been refereed by someone, Please mention their name &Contact details </label>
                                        <input
                                        type="text"
                                        id="refereed"
                                        name="refereed"
                                        className="form-control"
                                        required
                                        />
                                    </div>
                                    </div>

                                    <div className="col-md-12">
                                    <div className="formGroup">
                                        <label htmlFor="resume">Upload Resume*</label>
                                        <input
                                        type="file"
                                        id="resume"
                                        name="resume"
                                        className="form-control"
                                        required
                                        />
                                    </div>
                                    </div>

                                    <div className="col-md-12">
                                    <div className="actionGroup">
                                        <button type="submit" className={'btn btnPrimary ' + CommonStyle.buttonLine}>
                                        <span>Send</span>
                                        </button>
                                    </div>
                                    </div>
                                </div>
                            </form>
                        </div>
                    </div>
                </div>
            </div>
        </Container>    
    </section>
    );
};
export default CareerForm;