import "./usecases.css";

function UseCases() {
  return (
    <div className="usecase-container">
      <div className="header">
        <h2>Case Studies</h2>
        <p>
          Explore Real-Life Examples of Our Proven Digital Marketing <br />{" "}
          Success through Our Case Studies
        </p>
      </div>
      <div className="usecase-card-container">
        <div className="usecase-card-content">
          <p>
            For a local restaurant, we <br />
            implemented a targeted PPC <br />
            campaign that resulted in a 50% <br />
            increase in website traffic and a <br />
            25% increase in sales.
          </p>
          <span>
            <span className="learn-more-icon" aria-hidden="true">↗</span> learn more
          </span>
        </div>
        <div className="usecase-card-content">
          <p>
            For a B2B software company, we <br />
            developed an SEO strategy that <br />
            resulted in a first page ranking <br />
            for key keywords and a 200% <br />
            increase in organic traffic.
          </p>

          <span>
            <span className="learn-more-icon" aria-hidden="true">↗</span> learn more
          </span>
        </div>
        <div className="usecase-card-content">
          <p>
            For a national retail chain, we <br />
            created a social media <br />
            marketing campaign that <br /> increased followers by 25% and <br />
            generated a 20% increase in <br />
            online sales.
          </p>

          <span>
            <span className="learn-more-icon" aria-hidden="true">↗</span> learn more
          </span>
        </div>
      </div>
    </div>
  );
}

export default UseCases;
