import React, { useState } from "react";

export default function TextForm(props) {
  const handleUpClick = () => {
    let newText = text.toUpperCase();
    setText(newText);
    props.showAlert("Converted to UpperCase.", "success")
  };

  const handleLoClick = () => {
    let newText = text.toLowerCase();
    setText(newText);
    props.showAlert("Converted to LowerCase.", "success");
  };

  const handleClearClick = () => {
    let newText = ''
    setText(newText);
    props.showAlert("Clear Text.", "success")

  };
  

  const handleOnChange = (event) => {
    setText(event.target.value);
  };

  const [text, setText] = useState('');
  return (
    <>
    <div className="container" style={{color:props.mode==='dark'?'white':'black'}}>
      <h1 >{props.heading}</h1>
      <div className="mb-3">
        <textarea className="form-control" value={text} onChange={handleOnChange} id="myBox" rows="8" 
        style={{backgroundColor:props.mode==='dark'?'#91BAD6':'white',color:props.mode==='dark'?'white':'black'}} ></textarea>
      </div>
      <button className="btn btn-primary mx-2" onClick={handleUpClick}>
        Conver to Uppercase
      </button>
      <button className="btn btn-primary mx-2" onClick={handleLoClick}>
        Conver to Lowercase
      </button>
      <button className="btn btn-primary mx-2" onClick={handleClearClick}>
       Clear
      </button>
    </div>
 
    <div className="container my-3" style={{color:props.mode==='dark'?'white':'black'}}>
        <h2>Yout Text Summary</h2>
        <p>{text.split(" ").length} words and {text.length} characters</p>
        <p>{0.008 * text.split(" ").length} Minute to Read</p>
        <h2>Preview</h2>
        <p>{text}</p>
    </div>

    </>
  );
}
