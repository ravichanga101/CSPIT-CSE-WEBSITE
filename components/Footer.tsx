// components/Footer.tsx
// Equivalent of include/footer.php

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer id="footer">
      <div className="container">
        <div className="copyright">
          &copy; Copyright {year}&nbsp;<strong>CHARUSAT</strong>. All Rights Reserved
        </div>
      </div>

      {/* Back to top */}
      <a href="#" className="back-to-top" aria-label="Back to top">
        <i className="fa fa-chevron-up" />
      </a>
    </footer>
  );
}
