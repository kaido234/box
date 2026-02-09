// Box.jsx
const Box = ({ subjectCode }) => {
  const boxStyle = {
    backgroundColor: '#FFC0CB',
    border: '2px solid black', // Added border
    width: '200px', // Fixed width for square shape
    height: '200px', // Fixed height for square shape
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    textAlign: 'center',
  };

  return (
    <div style={boxStyle}>
      <h2 style={{ margin: 0, fontSize: '1.2em', color: 'black' }}>{subjectCode}</h2>
    </div>
  );
};

export default Box;