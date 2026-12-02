import "./index.css";

function NavBar() {
  const handleOpenSideBar = () => {
    const sidebar = document.querySelector(".sidebar");
    sidebar.style.display = "flex";
    sidebar.style.transform = "translateX(0)";
  };
  const handleCloseSideBar = () => {
    const sidebar = document.querySelector(".sidebar");
    sidebar.style.display = "none";

    console.log("clicked");
  };

  return (
    <nav>
      <div className="logo">
        <h4>Positivus</h4>
      </div>
      <div className="nav-links">
        <ul className="sidebar">
          <i onClick={handleCloseSideBar} id="close-btn" class="bx bx-x"></i>
          <li>
            <a href="">About us</a>
          </li>
          <li>
            <a href="">Services</a>
          </li>
          <li>
            <a href="#usecase">Use Cases</a>
          </li>
          <li>
            <a href="">Pricing</a>
          </li>
          <li>
            <a href="">Blog</a>
          </li>
          <li>
            <a href="">Request a qoute</a>
          </li>
        </ul>
        <ul className="mainbar">
          <li>
            <a href="">About us</a>
          </li>
          <li>
            <a href="">Services</a>
          </li>
          <li>
            <a href="">Use Cases</a>
          </li>
          <li>
            <a href="">Pricing</a>
          </li>
          <li>
            <a href="">Blog</a>
          </li>
          <li className="button">
            <a href="">Request a qoute</a>
          </li>
        </ul>
        <span
          onClick={handleOpenSideBar}
          id="home-btn"
          class="material-symbols-outlined"
        >
          menu
        </span>
      </div>
    </nav>
  );
}

export default NavBar;
