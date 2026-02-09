// Header.jsx
const Header = ({ name }) => {
  return (
    <header style={{ marginBottom: '20px' }}>
      <h1 style={{ margin: 0, fontSize: '2em', color: 'black' }}>{name}</h1>
    </header>
  );
};

export default Header;