import { useState } from "react";
import { Link } from "react-router-dom";

function ShortenerPage() {
  const [url, setUrl] = useState("");
  const [validity, setValidity] = useState("");
  const [shortcode, setShortcode] = useState("");

  const handleSubmit = () => {
    if (!url) {
      alert("Please enter a URL");
      return;
    }

    const urlData = {
      originalUrl: url,
      validity: validity || 30,
      shortCode:
        shortcode || Math.random().toString(36).substring(2, 8),
      createdAt: new Date().toISOString(),
    };

    const existingUrls =
      JSON.parse(localStorage.getItem("shortenedUrls")) || [];

    existingUrls.push(urlData);

    localStorage.setItem(
      "shortenedUrls",
      JSON.stringify(existingUrls)
    );

    alert("URL Shortened Successfully!");

    setUrl("");
    setValidity("");
    setShortcode("");
  };

  return (
    <div style={{ padding: "20px" }}>
      <h1>URL Shortener</h1>

      <input
        type="text"
        placeholder="Enter Long URL"
        value={url}
        onChange={(e) => setUrl(e.target.value)}
      />

      <br />
      <br />

      <input
        type="number"
        placeholder="Validity in Minutes"
        value={validity}
        onChange={(e) => setValidity(e.target.value)}
      />

      <br />
      <br />

      <input
        type="text"
        placeholder="Custom Shortcode"
        value={shortcode}
        onChange={(e) => setShortcode(e.target.value)}
      />

      <br />
      <br />

      <button onClick={handleSubmit}>
        Shorten URL
      </button>

      <br />
      <br />

      <Link to="/stats">
        View Statistics
      </Link>
    </div>
  );
}

export default ShortenerPage;