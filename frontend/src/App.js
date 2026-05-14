import React, { useState } from "react";
import axios from "axios";

function App() {

  const [file, setFile] = useState(null);
  const [results, setResults] = useState([]);
  const [riskScore, setRiskScore] = useState(0);
  const [riskCategory, setRiskCategory] = useState("");
  const [loading, setLoading] = useState(false);


  const handleUpload = async () => {

    if (!file) {
      alert("Please select a contract file");
      return;
    }

    const formData = new FormData();
    formData.append("file", file);

    try {

      setLoading(true);

      const response = await axios.post(
        "http://127.0.0.1:5000/upload",
        formData
      );

      setResults(response.data.results);
      setRiskScore(response.data.overall_risk_score);
      setRiskCategory(response.data.risk_category);

      setLoading(false);

    } catch (error) {

      console.log(error);
      alert("Upload failed");
      setLoading(false);
    }
  };


  const downloadReport = async () => {

    try {

      const response = await axios.post(
        "http://127.0.0.1:5000/download-report",
        { results },
        { responseType: "blob" }
      );

      const url = window.URL.createObjectURL(
        new Blob([response.data])
      );

      const link = document.createElement("a");

      link.href = url;

      link.setAttribute(
        "download",
        "contract_report.pdf"
      );

      document.body.appendChild(link);

      link.click();

    } catch (error) {

      console.log(error);
      alert("PDF download failed");
    }
  };


  const getScoreColor = () => {

    if (riskScore >= 70) return "#ff4d4f";

    if (riskScore >= 40) return "#faad14";

    return "#52c41a";
  };


  return (

    <div
      style={{
        minHeight: "100vh",
        background: "linear-gradient(to right, #141e30, #243b55)",
        padding: "40px",
        fontFamily: "Arial"
      }}
    >

      <div
        style={{
          maxWidth: "1100px",
          margin: "auto"
        }}
      >

        {/* Header */}
        <div
          style={{
            background: "white",
            borderRadius: "20px",
            padding: "40px",
            boxShadow: "0 8px 30px rgba(0,0,0,0.2)",
            marginBottom: "30px"
          }}
        >

          <h1
            style={{
              fontSize: "42px",
              marginBottom: "10px",
              color: "#141e30"
            }}
          >
            AI Contract Risk Flagging Tool
          </h1>

          <p
            style={{
              color: "gray",
              fontSize: "18px"
            }}
          >
            Upload legal contracts and analyze risky clauses using AI.
          </p>


          {/* Upload Section */}
          <div
            style={{
              marginTop: "30px",
              padding: "30px",
              border: "2px dashed #1890ff",
              borderRadius: "15px",
              textAlign: "center",
              background: "#f7fbff"
            }}
          >

            <input
              type="file"
              onChange={(e) =>
                setFile(e.target.files[0])
              }
            />

            <br /><br />

            <button
              onClick={handleUpload}
              style={{
                background: "#1890ff",
                color: "white",
                border: "none",
                padding: "14px 28px",
                borderRadius: "10px",
                fontSize: "16px",
                cursor: "pointer",
                marginRight: "15px"
              }}
            >
              Analyze Contract
            </button>

            <button
              onClick={downloadReport}
              style={{
                background: "#52c41a",
                color: "white",
                border: "none",
                padding: "14px 28px",
                borderRadius: "10px",
                fontSize: "16px",
                cursor: "pointer"
              }}
            >
              Download PDF Report
            </button>

            {
              file && (
                <p
                  style={{
                    marginTop: "20px",
                    color: "#555"
                  }}
                >
                  Selected File: {file.name}
                </p>
              )
            }

          </div>

        </div>


        {/* Loading */}
        {
          loading && (
            <div
              style={{
                textAlign: "center",
                color: "white",
                fontSize: "24px",
                marginBottom: "30px"
              }}
            >
              AI is analyzing the contract...
            </div>
          )
        }


        {/* Risk Score */}
        {
          results.length > 0 && (

            <div
              style={{
                background: "white",
                borderRadius: "20px",
                padding: "30px",
                marginBottom: "30px",
                boxShadow: "0 8px 25px rgba(0,0,0,0.2)"
              }}
            >

              <h2
                style={{
                  marginBottom: "20px",
                  color: "#141e30"
                }}
              >
                Overall Contract Risk
              </h2>

              <div
                style={{
                  width: "100%",
                  background: "#eee",
                  height: "30px",
                  borderRadius: "20px",
                  overflow: "hidden"
                }}
              >

                <div
                  style={{
                    width: `${riskScore}%`,
                    background: getScoreColor(),
                    height: "100%",
                    transition: "0.5s"
                  }}
                ></div>

              </div>

              <h1
                style={{
                  marginTop: "20px",
                  color: getScoreColor()
                }}
              >
                {riskScore}/100 — {riskCategory}
              </h1>

            </div>
          )
        }


        {/* Results */}
        {
          results.map((item, index) => (

            <div
              key={index}
              style={{
                background: "white",
                borderLeft: `10px solid ${item.color}`,
                borderRadius: "20px",
                padding: "30px",
                marginBottom: "25px",
                boxShadow: "0 6px 20px rgba(0,0,0,0.15)"
              }}
            >

              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  marginBottom: "20px"
                }}
              >

                <h2
                  style={{
                    color: item.color,
                    margin: 0
                  }}
                >
                  {item.risk_level} RISK
                </h2>

                <span
                  style={{
                    background: item.color,
                    color: "white",
                    padding: "8px 18px",
                    borderRadius: "20px",
                    fontWeight: "bold"
                  }}
                >
                  {item.keyword.toUpperCase()}
                </span>

              </div>


              <div
                style={{
                  background: "#f8f8f8",
                  padding: "20px",
                  borderRadius: "12px",
                  marginBottom: "20px"
                }}
              >
                <h3>Original Clause</h3>
                <p
                  style={{
                    lineHeight: "1.8",
                    color: "#333"
                  }}
                >
                  {item.clause}
                </p>
              </div>


              <div
                style={{
                  background: "#eef7ff",
                  padding: "20px",
                  borderRadius: "12px"
                }}
              >
                <h3>AI Explanation</h3>
                <p
                  style={{
                    lineHeight: "1.8",
                    color: "#333"
                  }}
                >
                  {item.explanation}
                </p>
              </div>

            </div>
          ))
        }

      </div>

    </div>
  );
}

export default App;