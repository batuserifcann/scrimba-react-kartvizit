import foto from "../assets/picture.jpg";

export default function Info() {
  return (
    <main>
      <img src={foto} alt="Picture of me" className="main-picture" />
      <div className="main-info">
        <h1>Serif Can Batu</h1>
        <h4>Web Developer</h4>
        <h5>
          <a href="canbatu.com">canbatu.com</a>
        </h5>
      </div>
      <div className="main-buttons">
        <button className="btn btn-email">Email</button>
        <button className="btn btn-linkedin">Linkedin</button>
      </div>
    </main>
  );
}
