import '../styles/header.css';
const Header = () => {
  return (
    <div className="header">
      <div className="header-title-box">
        <h1 className="header-title">Welcome, Nikolas Hood</h1>
        <span className="header-description">
          Here's is What's happening with your campigns
        </span>
      </div>
      <div className="create-campign-button">
        <button className="create-button text-sm-400">Create Campign</button>
      </div>
    </div>
  );
};

export default Header;
