import React, { useState, useEffect } from 'react';
import ContactStyle from '../../Style/ContactStyle.module.css';
import CommonStyle from '../../Style/CommonStyle.module.css';
import Container from 'react-bootstrap/Container';
import { getCsrfToken } from "../../../services/routes.services";
import constants from "../../../services/constants";
import parse from "html-react-parser";

const ParentLogin = ({ subtitle, details, mapdata }) => {
  
    // Form Submit 
     const handleSubmit = async (e) => {
    e.preventDefault(); // stop page reload

     const form = e.target;
 const token = await getCsrfToken();
    const payload = {
        webform_id: "parent_login",
        first_name: form.first_name.value,
        last_name: form.last_name.value,
        phone_no: form.phone_no.value,
        email: form.email.value,
        };

    try {
        const response = await fetch(
            `${constants.API_BASE_URL}/webform_rest/submit?_format=json`,
            {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
             "X-CSRF-Token": token,
        },
        credentials: "include", 
        body: JSON.stringify(payload),
        });

        const result = await response.json();

        if (response.ok) {
        alert("Form submitted successfully ✅");
        e.target.reset(); // clear form
        } else {
        alert(result.message || "Something went wrong ❌");
        }
    } catch (error) {
        console.error(error);
        alert("Server error ❌");
    }
    };
    // Form Submit end
  return (
     <section className={'lightGrayBg getTouch ' + ContactStyle.getTouch + ' ' + CommonStyle.spaceTB}>
        <Container className={'containerBoxed'}>
            <div className={'whiteBg applyOnlineBlock ' + ContactStyle.applyOnlineBlock}>
                <div className="row">
                    <div className="col-lg-6">
                        <div className={'text-start ' + CommonStyle.titleBlock}>
                            <h2 className='textBlack'>{parse(subtitle)}</h2>
                          {parse(details)}
                        </div>
                    </div>
                    <div className="col-lg-6">
                        <div className="formBlock">
                            <div className='formTitle'>
                                <h3>Parent Login</h3>
                                <p>Fill this form and send it to us</p>
                            </div>
                            <form className="formTheme" onSubmit={handleSubmit}  method="POST">
                                <div className="row">
                                    <div className="col-md-6">
                                    <div className="formGroup">
                                        <label htmlFor="firstName">First Name</label>
                                        <input
                                        type="text"
                                        id="firstName"
                                        name="first_name"
                                        className="form-control"
                                        required
                                        />
                                    </div>
                                    </div>

                                    <div className="col-md-6">
                                    <div className="formGroup">
                                        <label htmlFor="lastName">Last Name</label>
                                        <input
                                        type="text"
                                        id="lastName"
                                        name="last_name"
                                        className="form-control"
                                        required
                                        />
                                    </div>
                                    </div>

                                    <div className="col-md-6">
                                    <div className="formGroup">
                                        <label htmlFor="phone">Phone No</label>
                                        <input
                                        type="text"
                                        id="phone"
                                        name="phone_no"
                                        className="form-control"
                                        required
                                        />
                                    </div>
                                    </div> 

                                    <div className="col-md-6">
                                    <div className="formGroup">
                                        <label htmlFor="phone">Email</label>
                                        <input
                                        type="email"
                                        id="email"
                                        name="email"
                                        className="form-control"
                                        required
                                        />
                                    </div>
                                    </div> 

                                    <div className="col-md-12">
                                    <div className="actionGroup">
                                        <button type="submit" className={'btn btnPrimary ' + CommonStyle.buttonLine}>
                                        <span>LOGIN</span>
                                        </button>
                                    </div>
                                    </div>
                                </div>
                              </form>

                        </div>
                    </div>
                </div>
            </div>
            
            <div  className={ContactStyle.mapEmbed}>
             {parse(mapdata)}
             
            </div>
        </Container>    
    </section>
    );
};
export default ParentLogin;