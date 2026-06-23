function StatsPage() {
  const urls = JSON.parse(localStorage.getItem("shortenedUrls")) || [];

  return (
    <div>
      <h1>Statistics Page</h1>

      <pre>
        {JSON.stringify(urls, null, 2)}
      </pre>
    </div>
  );
}

export default StatsPage;