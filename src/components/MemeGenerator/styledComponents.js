import styled from 'styled-components'

export const Meamer = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 40px;
  min-height: 100vh;
  background-color: #d7dfe9;

  h1 {
    font-size: 28px;
    font-weight: bold;
    margin-bottom: 20px;
    color: #35469c;
    font-family: 'open-sans';
  }

  form {
    display: flex;
    flex-direction: column;
    gap: 15px;
    width: 100%;
    max-width: 400px;
    background: #ffffff;
    padding: 20px;
    border-radius: 10px;
    box-shadow: 0px 4px 12px rgba(0, 0, 0, 0.08);
  }

  label {
    font-size: 14px;
    color: #5a7184;
    margin-bottom: 4px;
  }

  input,
  select {
    padding: 10px;
    font-size: 14px;
    border: 1px solid #1e293b;
    border-radius: 6px;
    outline: none;
    transition: border-color 0.2s ease-in-out;
  }

  option {
    color: #35469c;
  }

  button {
    background-color: #3b82f6;
    color: white;
    padding: 10px;
    font-size: 16px;
    font-weight: 600;
    border: none;
    border-radius: 8px;
    cursor: pointer;
    transition: background-color 0.2s ease-in-out;
  }
`

export const Memegenerated = styled.div`
  background-image: url(${props => props.bgimage});
  background-size: cover;
  background-position: center;
  width: 400px;
  height: 400px;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  align-items: center;
  margin-top: 20px;
  color: white;
  font-weight: bold;
  text-shadow: 2px 2px 4px #7e858e;
`

export const MemeText = styled.p`
  font-size: ${props => props.fontSize}px;
  margin: 10px;
  text-align: center;

  ${props =>
    props.position === 'top'
      ? 'align-self: flex-start; margin-top: 20px;'
      : 'align-self: flex-end; margin-bottom: 20px;'}
`
