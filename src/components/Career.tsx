import "./styles/Career.css";

const Career = () => {
  return (
    <div className="career-section section-container">
      <div className="career-container">
        <h2>
          Education <span>&</span>
          <br /> experience
        </h2>
        <div className="career-info">
          <div className="career-timeline">
            <div className="career-dot"></div>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>B.Tech in Computer Science Engineering</h4>
                <h5>Generative AI specialization</h5>
              </div>
              <h3>2025</h3>
            </div>
            <p>
              NxtWave Disruptive Technologies collaborated with Aurora Deemed
              to be University. Current CGPA: 3.7 / 4 SCGP.
            </p>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Microsoft GitHub Copilot Dev Days Workshop</h4>
                <h5>Certification</h5>
              </div>
              <h3>2026</h3>
            </div>
            <p>
              Gained hands-on experience with AI-powered development workflows
              and GitHub Copilot features.
            </p>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>AI Agents 201 Workshop</h4>
                <h5>Certification</h5>
              </div>
              <h3>NOW</h3>
            </div>
            <p>
              Learned intelligent AI agent systems, automation workflows, and
              prompt engineering concepts. Also placed among the Top 20 Teams
              out of 120+ at a 24-hour hackathon with NyayBot and participated
              in IIT Hyderabad's LifeLink online hackathon.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Career;
