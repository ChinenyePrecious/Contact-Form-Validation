import styled from "styled-components";

export const FormWrapper = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
  height: 100%;
  padding: 0 20px;
`;

export const StyledForm = styled.form`
  width: 100%;
  max-width: 9 00px;
  padding: 40px 100px;
  border-radius: 10px;
  background-color: #fff;
  display: flex;
  justify-content: center;
  align-items: center;
  flex-direction: column;
  gap: 1rem;
`;

export const StyleInput = styled.input`
  width: 100%;
  height: 30px;
  border-top: none;
  border-right: none;
  border-left: none;
  outline: none;
`;

export const StyleTextArea = styled.textarea`
  width: 100%;
  resize: none;
`;

export const Select = styled.select`
  width: 100%;
  height: 30px;
  border-top: none;
  border-right: none;
  border-left: none;
  outline: none;
  color: #000;
`;

export const StyleButton = styled.button`
  padding: 15px 25px;
  width: 100%;
  border-radius: 40px;
  font-size: 20px;
  font-weight: 600;
  color: #fff;
  background-color: #0a1f44;
  outline: none;
  border: none;
`;

export const PDiv = styled.div`
  height: 3px;
  line-height: 1px;
`;
