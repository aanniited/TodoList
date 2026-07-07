import { Link } from "react-router-dom";

const MainPage = () => {
  return (
    <div className="page-container">
      <h1>ჰარი პოტერი (Harry Potter)</h1>
      
      <img 
        src="https://images.ctfassets.net/usf1vwtu24tk/3SQCCM2m8624gcQMc6y6w0/8869999249744fbcb88015ac93f982cf/HarryPotter_WB_F4_HarryPotterWithWand_NumberedStill_080615_Port.jpg" 
        alt="Harry Potter" 
        className="character-img"
      />

      <ul className="facts-list">
        <li><Link to="/wand" className="fact-link">ჯადოსნური ჯოხი ✨</Link></li>
        <li><Link to="/patronus" className="fact-link">პატრონუსი 🦌</Link></li>
        <li><Link to="/scar" className="fact-link">ელვისებური ნაწიბური ⚡</Link></li>
      </ul>
    </div>
  );
};

export default MainPage;