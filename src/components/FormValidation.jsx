import { useState } from "react";

import {FormWrapper, StyledForm, StyleInput, StyleTextArea,StyleButton , Select,  PDiv} from "./styles/Styles";


function FormValidation() {
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [subject, setSubject] = useState("");

  const [errorFullname, setErrorFullname] = useState("");
  const [errorEmail, setErrorEmail] = useState("");
  const [errorMessage, setErrorMessage] = useState("");
  const[errorSubject, setErrorSubject]=useState("")

  const [fullNameColor, setFullNameColor] = useState("");
  const [emailColor, setEmailColor] = useState("");
  const [messageColor, setMessageColor] = useState("");
  const [subjectColor, setSubjectColor]=useState("")
const validate=(e)=>{
  e.preventDefault()

  if (fullName.length > 8){
    setErrorFullname("");
    setFullNameColor("green")
    console.log(fullName)
    
  }

  else{
    setErrorFullname('Full name must be more than 8 letter')
    setFullNameColor("red")
  }

  if(email.includes ('@') ){
    setErrorEmail("")
    setEmailColor("green")
    console.log(email);
    
  }

  else{
    setErrorEmail("Email shoul have @")
    setEmailColor("red")
  }


  if(subject !== "Select a Subject"){
  setErrorSubject("");
  setSubjectColor("green")
  console.log(subject)
}
else{
  setErrorSubject("Please pick a subject")
   setSubjectColor("red")
}

  if(message !== ""){
    setErrorMessage("")
    setMessageColor("green")
    console.log(message)
  }
  else{
    setErrorMessage("Write a Message")
    setMessageColor("red")
  }


  alert(`${fullName}, ${email}, ${subject}, ${message}`);

}
  return (
    <div>
      <FormWrapper>
        <StyledForm>
          <h2>Send Us a Message</h2>
          <StyleInput
            type="text"
            value={fullName}
            style={{borderColor: fullNameColor}}
            placeholder="Full name"
            onChange={(e) => {
              setFullName(e.target.value);
            }}
          />
          <PDiv>
          <p  style={{color: fullNameColor}}>{errorFullname}</p>
          </PDiv>
          <StyleInput
            type="email"
            value={email}
            style={{borderColor: emailColor}}
            placeholder="Your email"
            onChange={(e) => setEmail(e.target.value)}/>
            <PDiv>
            <p style={{color:emailColor}}>{errorEmail}</p>
            </PDiv>
         
          <Select value={subject} style={{borderColor: subjectColor}} onChange={(e) => setSubject(e.target.value)}>
            <option value="" disabled>
              Select a Subject
            </option>
            <option value="post">I want to make a Post</option>
            <option value="general">General Inquiry</option>
            <option value="feedback">Feedback</option>
            <option value="collaboration">Collaboration</option>
            <option value="bug">Bug Report</option>
            <option value="support">Technical Support</option>
            <option value="others">Others</option>
          </Select>
          <PDiv>
            <p style={{color:subjectColor}}>{errorSubject}</p>
            </PDiv>

          <StyleTextArea
            value={message}
            style={{borderColor: messageColor}}
            placeholder="Your message goes here"
            onChange={(e) => setMessage(e.target.value)} rows={5} 
          ></StyleTextArea>

          <PDiv>
          <p style={{color: messageColor}}>{errorMessage}</p>
          </PDiv>

          <StyleButton type="submit" onClick={validate}>Submit</StyleButton>
          </StyledForm>
       </FormWrapper>
    </div>
  );
}

export default FormValidation;
