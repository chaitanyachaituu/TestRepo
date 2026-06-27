function ButtoninLine() {
    const style = {
      backgroundColor: '#4CAF50', // Green background
      border: 'none',             // Remove border
      color: 'white',             // White text
      padding: '15px 32px',       // Some padding
      textAlign: 'center',        // Centered text
      textDecoration: 'none',     // Remove underline
      display: 'inline-block',    // Inline-block element
      fontSize: '16px',           // Increase font size
      margin: '4px 2px',          // Some margin
      cursor: 'pointer',          // Pointer/hand icon on hover
      borderRadius: '8px',        // Rounded corners
    };
  
    return (
      <>
        <button style={style}>Click Me</button>
      </>
    );
  }
  
  export default ButtoninLine;
  