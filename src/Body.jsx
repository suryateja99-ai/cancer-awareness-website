import "./Body.css"

import { useState, useEffect } from "react";
import "./Body.css";

function Body() {
  const [quote, setQuote] = useState("");
  const [data, setData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const handleData = (e) => {
    setData({ ...data, [e.target.name]: e.target.value });
  };

  useEffect(() => {
    fetchQuote();
  }, []);

  async function fetchQuote() {
    try {
      const res = await fetch("https://api.quotable.io/random?tags=wisdom|inspirational");
      const json = await res.json();
      setQuote(json.content);
    } catch (err) {
      console.error("Failed to load quote", err);
    }
  }

  return (
    <div className="body-container">

      
      <section className="awareness">
        <h2>Why Cancer Awareness Matters</h2>
        <p>
          Early detection saves lives. Spreading awareness, supporting patients,
          and encouraging preventive checkups can significantly reduce the impact of cancer.
        </p>
      </section>

      
      <section className="contact">
        <h3>Contact Us</h3>
        <input 
          type="text"
          name="name"
          placeholder="Name"
          value={data.name}
          onChange={handleData}
        />
        <input 
          type="email"
          name="email"
          placeholder="Email"
          value={data.email}
          onChange={handleData}
        />
        <textarea
          name="message"
          placeholder="Message"
          value={data.message}
          onChange={handleData}
        ></textarea>
        <button className="submit-btn">Submit</button>
      </section>

      
      <section className="quote-box">
        <h3>Daily Inspirational Quote</h3>
        <p className="quote-text">{quote || "Loading quote..."}</p>
        <button className="refresh-btn" onClick={fetchQuote}>Get Another Quote</button>
      </section>

    </div>
  );
}

export default Body;
