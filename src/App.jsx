import Header from "./components/Header/Header";
import "./assets/styles/global.css";
import Home from "./pages/Home/Home";

function App() {
  return (
    <div className="App">
      <Header />
      <main className="main-content">
        <Home />
      </main>
      <footer className="footer">
        <div className="footer-container">
          <div className="footer-section">
            <h3>Olive Hardware Store</h3>
            <p>متجرك الموثوق لقطع الكمبيوتر والإكسسوارات الاكرتونية</p>
          </div>
          <div className="footer-section">
            <h4>روابط</h4>
            <ul>
              <li>
                <a href="#about">من نحن</a>
              </li>
              <li>
                <a href="#contact">اتصل بنا</a>
              </li>
              <li>
                <a href="#terms">الشروط والاحكام</a>
              </li>
            </ul>
          </div>
          <div className="footer-section">
            <h4>تواصل معنا</h4>
            <p>awewe@gmail.com</p>
            <p>الهاتف: 0440404004</p>
          </div>
        </div>
        <div className="footer-bottom">
          <p>&copy; 2024-2025 Olive Hardware Store. جميع الحقوق محفوظة.</p>
        </div>
      </footer>
    </div>
  );
}

export default App;
