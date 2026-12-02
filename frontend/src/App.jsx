


import { useState } from "react";
import "./App.css";

function App() {
  const [page, setPage] = useState("login");

  // =========================
  // LOGIN
  // =========================

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loginMessage, setLoginMessage] = useState("");

  // =========================
  // REGISTER
  // =========================

  const [name, setName] = useState("");
  const [registerEmail, setRegisterEmail] = useState("");
  const [registerPassword, setRegisterPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [registerMessage, setRegisterMessage] = useState("");
  const [showRegisterPassword, setShowRegisterPassword] =
    useState(false);

  // =========================
  // RESUME ANALYZER
  // =========================

  const [file, setFile] = useState(null);
  const [message, setMessage] = useState("");
  const [resumeText, setResumeText] = useState("");
  const [analysis, setAnalysis] = useState(null);
  const [jobDescription, setJobDescription] = useState("");
  const [matchResult, setMatchResult] = useState(null);
  const [loading, setLoading] = useState(false);

  // =========================
  // LOGIN
  // =========================

  const handleLogin = async (event) => {
    event.preventDefault();

    if (!email.trim() || !password.trim()) {
      setLoginMessage("Please enter your email and password.");
      return;
    }

    try {
      setLoginMessage("");

      const response = await fetch(
        "http://localhost:8080/api/users/login",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            email,
            password,
          }),
        }
      );

      if (!response.ok) {
        setLoginMessage("Invalid email or password.");
        return;
      }

      await response.json();

      setLoginMessage("Login successful!");

      setTimeout(() => {
        setPage("dashboard");
      }, 700);

    } catch (error) {
      setLoginMessage(
        "Backend connection failed. Please start Spring Boot."
      );
    }
  };

  // =========================
  // REGISTER
  // =========================

  const handleRegister = async (event) => {
    event.preventDefault();

    if (
      !name.trim() ||
      !registerEmail.trim() ||
      !registerPassword.trim() ||
      !confirmPassword.trim()
    ) {
      setRegisterMessage("Please fill in all fields.");
      return;
    }

    if (registerPassword !== confirmPassword) {
      setRegisterMessage("Passwords do not match.");
      return;
    }

    try {
      setRegisterMessage("");

      const response = await fetch(
        "http://localhost:8080/api/users/register",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            name,
            email: registerEmail,
            password: registerPassword,
          }),
        }
      );

      const result = await response.text();

      if (!response.ok) {
        setRegisterMessage(
          result || "Registration failed."
        );
        return;
      }

      setRegisterMessage(
        "Account created successfully!"
      );

      setName("");
      setRegisterEmail("");
      setRegisterPassword("");
      setConfirmPassword("");

      setTimeout(() => {
        setPage("login");
        setRegisterMessage("");
      }, 1500);

    } catch (error) {
      setRegisterMessage(
        "Backend connection failed. Please start Spring Boot."
      );
    }
  };

  // =========================
  // FILE CHANGE
  // =========================

  const handleFileChange = (event) => {
    const selectedFile = event.target.files[0];

    if (!selectedFile) {
      return;
    }

    if (
      selectedFile.type !== "application/pdf" &&
      !selectedFile.name.toLowerCase().endsWith(".pdf")
    ) {
      setFile(null);
      setMessage("Please select a PDF file only.");
      return;
    }

    setFile(selectedFile);
    setMessage("");
    setResumeText("");
    setAnalysis(null);
    setMatchResult(null);
  };

  // =========================
  // UPLOAD RESUME
  // =========================

  const uploadResume = async () => {
    if (!file) {
      setMessage("Please select a PDF file.");
      return;
    }

    const formData = new FormData();
    formData.append("file", file);

    try {
      setLoading(true);
      setMessage("");

      const response = await fetch(
        "http://localhost:8080/api/resumes/upload",
        {
          method: "POST",
          body: formData,
        }
      );

      const result = await response.text();

      if (!response.ok) {
        setMessage("Resume upload failed.");
        return;
      }

      setMessage(result);

    } catch (error) {
      setMessage(
        "Upload failed. Please check the backend server."
      );
    } finally {
      setLoading(false);
    }
  };

  // =========================
  // EXTRACT TEXT
  // =========================

  const extractResumeText = async () => {
    if (!file) {
      setMessage("Please select a PDF file.");
      return;
    }

    const formData = new FormData();
    formData.append("file", file);

    try {
      setLoading(true);
      setMessage("");

      const response = await fetch(
        "http://localhost:8080/api/resumes/extract-text",
        {
          method: "POST",
          body: formData,
        }
      );

      const result = await response.text();

      if (!response.ok) {
        setMessage("Text extraction failed.");
        return;
      }

      setResumeText(result);
      setMessage("Resume text extracted successfully!");

    } catch (error) {
      setMessage(
        "Text extraction failed. Please check the backend."
      );
    } finally {
      setLoading(false);
    }
  };

  // =========================
  // ANALYZE RESUME
  // =========================

  const analyzeResume = async () => {
    if (!resumeText) {
      setMessage("Please extract resume text first.");
      return;
    }

    try {
      setLoading(true);
      setMessage("");

      const response = await fetch(
        "http://localhost:8080/api/resumes/analyze",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            resumeText: resumeText,
          }),
        }
      );

      const result = await response.json();

      if (!response.ok) {
        setMessage("Resume analysis failed.");
        return;
      }

      setAnalysis(result);
      setMessage("Resume analyzed successfully!");

    } catch (error) {
      setMessage(
        "Analysis failed. Please check the backend."
      );
    } finally {
      setLoading(false);
    }
  };

  // =========================
  // JOB MATCH
  // =========================

  const matchJob = async () => {
    if (!resumeText) {
      setMessage("Please extract resume text first.");
      return;
    }

    if (!jobDescription.trim()) {
      setMessage("Please enter a job description.");
      return;
    }

    try {
      setLoading(true);
      setMessage("");

      const response = await fetch(
        "http://localhost:8080/api/resumes/match",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            resumeText: resumeText,
            jobDescription: jobDescription,
          }),
        }
      );

      const result = await response.json();

      if (!response.ok) {
        setMessage("Job matching failed.");
        return;
      }

      setMatchResult(result);
      setMessage("Job match completed successfully!");

    } catch (error) {
      setMessage(
        "Job matching failed. Please check the backend."
      );
    } finally {
      setLoading(false);
    }
  };

  // =========================
  // LOGOUT
  // =========================

  const logout = () => {
    setPage("login");

    setEmail("");
    setPassword("");
    setLoginMessage("");

    setFile(null);
    setResumeText("");
    setAnalysis(null);
    setJobDescription("");
    setMatchResult(null);
    setMessage("");
  };

  // =========================
  // REGISTER PAGE
  // =========================

  if (page === "register") {
    return (
      <div className="login-page">

        <section className="login-left">

          <div className="brand">
            <div className="brand-icon">
              AI
            </div>

            <div>
              <h2>ResumeAI</h2>
              <span>AI Resume Analyzer</span>
            </div>
          </div>

          <div className="hero-content">

            <div className="ai-badge">
              ✦ JOIN RESUMEAI
            </div>

            <h1>
              Start your
              <br />
              <span>career journey.</span>
            </h1>

            <p>
              Create your account and unlock smart
              resume analysis, skill detection and
              job matching.
            </p>

            <div className="features">

              <div className="feature">
                <div className="feature-icon">
                  ✓
                </div>

                <div>
                  <strong>
                    AI Resume Analysis
                  </strong>

                  <small>
                    Analyze your resume automatically.
                  </small>
                </div>
              </div>

              <div className="feature">
                <div className="feature-icon">
                  ✓
                </div>

                <div>
                  <strong>
                    Skill Detection
                  </strong>

                  <small>
                    Discover the skills in your resume.
                  </small>
                </div>
              </div>

              <div className="feature">
                <div className="feature-icon">
                  ✓
                </div>

                <div>
                  <strong>
                    Job Compatibility
                  </strong>

                  <small>
                    Find out how well you match a job.
                  </small>
                </div>
              </div>

            </div>
          </div>

          <div className="left-footer">
            Secure • Fast • AI Powered
          </div>

        </section>

        <section className="login-right">

          <div className="login-card">

            <div className="login-heading">

              <span className="welcome">
                CREATE ACCOUNT
              </span>

              <h1>
                Join ResumeAI
              </h1>

              <p>
                Create your account to get started.
              </p>

            </div>

            {registerMessage && (
              <div
                className={
                  registerMessage ===
                  "Account created successfully!"
                    ? "success-message"
                    : "error-message"
                }
              >
                <span>
                  {registerMessage ===
                  "Account created successfully!"
                    ? "✓"
                    : "!"}
                </span>

                {registerMessage}
              </div>
            )}

            <form onSubmit={handleRegister}>

              <div className="form-group">
                <label>Full name</label>

                <div className="input-box">
                  <span className="input-icon">
                    👤
                  </span>

                  <input
                    type="text"
                    placeholder="Enter your full name"
                    value={name}
                    onChange={(event) =>
                      setName(event.target.value)
                    }
                  />
                </div>
              </div>

              <div className="form-group">
                <label>Email address</label>

                <div className="input-box">
                  <span className="input-icon">
                    ✉
                  </span>

                  <input
                    type="email"
                    placeholder="Enter your email"
                    value={registerEmail}
                    onChange={(event) =>
                      setRegisterEmail(
                        event.target.value
                      )
                    }
                  />
                </div>
              </div>

              <div className="form-group">
                <label>Password</label>

                <div className="input-box">
                  <span className="input-icon">
                    🔒
                  </span>

                  <input
                    type={
                      showRegisterPassword
                        ? "text"
                        : "password"
                    }
                    placeholder="Create a password"
                    value={registerPassword}
                    onChange={(event) =>
                      setRegisterPassword(
                        event.target.value
                      )
                    }
                  />

                  <button
                    type="button"
                    className="show-password"
                    onClick={() =>
                      setShowRegisterPassword(
                        !showRegisterPassword
                      )
                    }
                  >
                    {showRegisterPassword
                      ? "Hide"
                      : "Show"}
                  </button>
                </div>
              </div>

              <div className="form-group">
                <label>Confirm password</label>

                <div className="input-box">
                  <span className="input-icon">
                    🔐
                  </span>

                  <input
                    type="password"
                    placeholder="Confirm your password"
                    value={confirmPassword}
                    onChange={(event) =>
                      setConfirmPassword(
                        event.target.value
                      )
                    }
                  />
                </div>
              </div>

              <button
                type="submit"
                className="login-button"
              >
                Create account
                <span>→</span>
              </button>

            </form>

            <div className="register-text">
              <span>
                Already have an account?
              </span>

              <button
                type="button"
                onClick={() => {
                  setPage("login");
                  setRegisterMessage("");
                }}
              >
                Sign in
              </button>
            </div>

            <div className="security-text">
              🔐 Your information is protected and secure.
            </div>

          </div>

        </section>

      </div>
    );
  }

  // =========================
  // DASHBOARD
  // =========================

  if (page === "dashboard") {
    return (
      <div className="dashboard-page">

        {/* SIDEBAR */}

        <aside className="sidebar">

          <div className="dashboard-brand">

            <div className="brand-icon">
              AI
            </div>

            <div>
              <h2>ResumeAI</h2>
              <span>Resume Analyzer</span>
            </div>

          </div>

          <nav className="dashboard-nav">

            <button className="active">
              <span>▣</span>
              Dashboard
            </button>

            <button
              onClick={() =>
                document
                  .getElementById("upload-section")
                  ?.scrollIntoView({
                    behavior: "smooth",
                  })
              }
            >
              <span>↑</span>
              Resume Upload
            </button>

            <button
              onClick={() =>
                document
                  .getElementById("analysis-section")
                  ?.scrollIntoView({
                    behavior: "smooth",
                  })
              }
            >
              <span>✦</span>
              AI Analysis
            </button>

            <button
              onClick={() =>
                document
                  .getElementById("match-section")
                  ?.scrollIntoView({
                    behavior: "smooth",
                  })
              }
            >
              <span>◎</span>
              Job Matching
            </button>

          </nav>

          <div className="sidebar-bottom">

            <button
              className="logout-button"
              onClick={logout}
            >
              <span>↪</span>
              Logout
            </button>

          </div>

        </aside>

        {/* MAIN */}

        <main className="dashboard-main">

          <header className="dashboard-header">

            <div>
              <span className="dashboard-label">
                AI RESUME ANALYZER
              </span>

              <h1>
                Resume Dashboard
              </h1>

              <p>
                Analyze your resume and discover your career opportunities.
              </p>
            </div>

            <div className="user-badge">
              <div className="user-avatar">
                {email
                  ? email.charAt(0).toUpperCase()
                  : "U"}
              </div>

              <div>
                <strong>
                  {email || "User"}
                </strong>

                <span>
                  Candidate
                </span>
              </div>
            </div>

          </header>

          {/* STATS */}

          <div className="stats-grid">

            <div className="stat-card">
              <div className="stat-icon">
                📄
              </div>

              <div>
                <span>
                  Resume
                </span>

                <strong>
                  {file ? "Uploaded" : "Not Uploaded"}
                </strong>
              </div>
            </div>

            <div className="stat-card">
              <div className="stat-icon">
                ✦
              </div>

              <div>
                <span>
                  Skills
                </span>

                <strong>
                  {analysis
                    ? analysis.totalSkillsFound
                    : "0"}
                </strong>
              </div>
            </div>

            <div className="stat-card">
              <div className="stat-icon">
                🎯
              </div>

              <div>
                <span>
                  Job Match
                </span>

                <strong>
                  {matchResult
                    ? `${matchResult.matchPercentage}%`
                    : "--"}
                </strong>
              </div>
            </div>

            <div className="stat-card">
              <div className="stat-icon">
                ✓
              </div>

              <div>
                <span>
                  Status
                </span>

                <strong>
                  {resumeText
                    ? "Analyzed"
                    : "Ready"}
                </strong>
              </div>
            </div>

          </div>

          {/* MESSAGE */}

          {message && (
            <div
              className={
                message.toLowerCase().includes("failed")
                  ? "dashboard-error"
                  : "dashboard-success"
              }
            >
              <span>
                {message.toLowerCase().includes("failed")
                  ? "!"
                  : "✓"}
              </span>

              {message}
            </div>
          )}

          {/* UPLOAD */}

          <section
            id="upload-section"
            className="dashboard-card"
          >

            <div className="card-header">

              <div>
                <span className="card-label">
                  STEP 01
                </span>

                <h2>
                  Upload your resume
                </h2>

                <p>
                  Upload a PDF resume to start the analysis.
                </p>
              </div>

              <div className="step-number">
                01
              </div>

            </div>

            <div className="upload-area">

              <div className="upload-symbol">
                ↑
              </div>

              <h3>
                {file
                  ? file.name
                  : "Drop your resume here"}
              </h3>

              <p>
                PDF files only
              </p>

              <label className="choose-file">
                {file
                  ? "Choose another PDF"
                  : "Choose PDF File"}

                <input
                  type="file"
                  accept=".pdf,application/pdf"
                  onChange={handleFileChange}
                />
              </label>

            </div>

            <div className="action-row">

              <button
                className="primary-action"
                onClick={uploadResume}
                disabled={loading}
              >
                {loading
                  ? "Processing..."
                  : "Upload Resume"}
              </button>

              <button
                className="secondary-action"
                onClick={extractResumeText}
                disabled={loading}
              >
                Extract Resume Text
              </button>

            </div>

          </section>

          {/* EXTRACTED TEXT */}

          {resumeText && (
            <section className="dashboard-card">

              <div className="card-header">

                <div>
                  <span className="card-label">
                    EXTRACTED CONTENT
                  </span>

                  <h2>
                    Resume Text
                  </h2>

                  <p>
                    Text extracted from your uploaded PDF.
                  </p>
                </div>

              </div>

              <textarea
                className="resume-textarea"
                value={resumeText}
                readOnly
              />

            </section>
          )}

          {/* ANALYSIS */}

          <section
            id="analysis-section"
            className="dashboard-card"
          >

            <div className="card-header">

              <div>
                <span className="card-label">
                  STEP 02
                </span>

                <h2>
                  AI Resume Analysis
                </h2>

                <p>
                  Detect technical skills from your resume.
                </p>
              </div>

              <div className="step-number">
                02
              </div>

            </div>

            <button
              className="primary-action"
              onClick={analyzeResume}
              disabled={!resumeText || loading}
            >
              {loading
                ? "Analyzing..."
                : "Analyze Resume"}
            </button>

            {analysis && (
              <div className="analysis-result">

                <div className="result-summary">

                  <div className="result-number">
                    {analysis.totalSkillsFound}
                  </div>

                  <div>
                    <strong>
                      Technical Skills Detected
                    </strong>

                    <p>
                      Skills identified from your resume.
                    </p>
                  </div>

                </div>

                <div className="skills-list">

                  {analysis.detectedSkills &&
                    analysis.detectedSkills.map(
                      (skill) => (
                        <span
                          key={skill}
                          className="skill-tag"
                        >
                          ✓ {skill}
                        </span>
                      )
                    )}

                </div>

              </div>
            )}

          </section>

          {/* JOB MATCH */}

          <section
            id="match-section"
            className="dashboard-card"
          >

            <div className="card-header">

              <div>
                <span className="card-label">
                  STEP 03
                </span>

                <h2>
                  Job Description Match
                </h2>

                <p>
                  Compare your resume with a job description.
                </p>
              </div>

              <div className="step-number">
                03
              </div>

            </div>

            <textarea
              className="job-textarea"
              placeholder="Paste the job description here..."
              value={jobDescription}
              onChange={(event) =>
                setJobDescription(
                  event.target.value
                )
              }
            />

            <button
              className="primary-action"
              onClick={matchJob}
              disabled={!resumeText || loading}
            >
              {loading
                ? "Matching..."
                : "Check Job Match"}
            </button>

            {matchResult && (
              <div className="match-result">

                <div className="match-score">

                  <div className="score-circle">
                    <span>
                      {matchResult.matchPercentage}%
                    </span>

                    <small>
                      MATCH
                    </small>
                  </div>

                  <div>
                    <h3>
                      Job Compatibility
                    </h3>

                    <p>
                      {matchResult.recommendation}
                    </p>
                  </div>

                </div>

                <div className="match-columns">

                  <div>
                    <h4>
                      Matched Skills
                    </h4>

                    <div className="skills-list">

                      {matchResult.matchedSkills &&
                        matchResult.matchedSkills.map(
                          (skill) => (
                            <span
                              key={skill}
                              className="skill-tag"
                            >
                              ✓ {skill}
                            </span>
                          )
                        )}

                    </div>
                  </div>

                  <div>
                    <h4>
                      Missing Skills
                    </h4>

                    <div className="skills-list">

                      {matchResult.missingSkills &&
                        matchResult.missingSkills.map(
                          (skill) => (
                            <span
                              key={skill}
                              className="missing-skill"
                            >
                              + {skill}
                            </span>
                          )
                        )}

                    </div>
                  </div>

                </div>

              </div>
            )}

          </section>

          <footer className="dashboard-footer">
            <span>
              © 2026 ResumeAI
            </span>

            <span>
              AI Powered Resume Analysis
            </span>
          </footer>

        </main>

      </div>
    );
  }

  // =========================
  // LOGIN PAGE
  // =========================

  return (
    <div className="login-page">

      <section className="login-left">

        <div className="brand">

          <div className="brand-icon">
            AI
          </div>

          <div>
            <h2>ResumeAI</h2>
            <span>AI Resume Analyzer</span>
          </div>

        </div>

        <div className="hero-content">

          <div className="ai-badge">
            ✦ AI POWERED RESUME ANALYZER
          </div>

          <h1>
            Build a better
            <br />
            <span>career with AI.</span>
          </h1>

          <p>
            Analyze your resume, discover your skills,
            and check how well your profile matches
            your dream job.
          </p>

          <div className="features">

            <div className="feature">
              <div className="feature-icon">
                ✓
              </div>

              <div>
                <strong>
                  Smart Resume Analysis
                </strong>

                <small>
                  Automatically detect your technical skills.
                </small>
              </div>
            </div>

            <div className="feature">
              <div className="feature-icon">
                ✓
              </div>

              <div>
                <strong>
                  Job Match Score
                </strong>

                <small>
                  Compare your resume with job requirements.
                </small>
              </div>
            </div>

            <div className="feature">
              <div className="feature-icon">
                ✓
              </div>

              <div>
                <strong>
                  Career Insights
                </strong>

                <small>
                  Find missing skills and improve your profile.
                </small>
              </div>
            </div>

          </div>

        </div>

        <div className="left-footer">
          Secure • Fast • AI Powered
        </div>

      </section>

      <section className="login-right">

        <div className="login-card">

          <div className="login-heading">

            <span className="welcome">
              WELCOME BACK
            </span>

            <h1>
              Sign in to your account
            </h1>

            <p>
              Continue your resume analysis journey.
            </p>

          </div>

          {loginMessage && (
            <div
              className={
                loginMessage === "Login successful!"
                  ? "success-message"
                  : "error-message"
              }
            >
              <span>
                {loginMessage ===
                "Login successful!"
                  ? "✓"
                  : "!"}
              </span>

              {loginMessage}
            </div>
          )}

          <form onSubmit={handleLogin}>

            <div className="form-group">

              <label>
                Email address
              </label>

              <div className="input-box">

                <span className="input-icon">
                  ✉
                </span>

                <input
                  type="email"
                  placeholder="Enter your email"
                  value={email}
                  onChange={(event) =>
                    setEmail(event.target.value)
                  }
                />

              </div>

            </div>

            <div className="form-group">

              <div className="password-row">

                <label>
                  Password
                </label>

                <button
                  type="button"
                  className="forgot-password"
                >
                  Forgot password?
                </button>

              </div>

              <div className="input-box">

                <span className="input-icon">
                  🔒
                </span>

                <input
                  type={
                    showPassword
                      ? "text"
                      : "password"
                  }
                  placeholder="Enter your password"
                  value={password}
                  onChange={(event) =>
                    setPassword(
                      event.target.value
                    )
                  }
                />

                <button
                  type="button"
                  className="show-password"
                  onClick={() =>
                    setShowPassword(
                      !showPassword
                    )
                  }
                >
                  {showPassword
                    ? "Hide"
                    : "Show"}
                </button>

              </div>

            </div>

            <div className="remember-row">

              <label>
                <input type="checkbox" />
                Remember me
              </label>

            </div>

            <button
              type="submit"
              className="login-button"
            >
              Sign in
              <span>→</span>
            </button>

          </form>

          <div className="register-text">

            <span>
              Don't have an account?
            </span>

            <button
              type="button"
              onClick={() => {
                setPage("register");
                setLoginMessage("");
              }}
            >
              Create an account
            </button>

          </div>

          <div className="security-text">
            🔐 Your information is protected and secure.
          </div>

        </div>

      </section>

    </div>
  );
}

export default App;

