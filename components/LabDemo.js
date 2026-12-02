
"use client";

import { useState } from "react";

export default function LabDemo({ type }) {
  const [input, setInput] = useState("");
  const [key, setKey] = useState("3");
  const [result, setResult] = useState("");
  const [rows, setRows] = useState([]);
  const [details, setDetails] = useState(null);
  const [error, setError] = useState("");

  function reset() {
    setResult("");
    setRows([]);
    setDetails(null);
    setError("");
  }

  // LAB 01: ASCII CAESAR CIPHER
  function runCaesar(mode) {
    reset();

    if (!input) {
      setError("Please enter some text.");
      return;
    }

    const shift = Number(key);

    if (
      !Number.isInteger(shift) ||
      shift < 0 ||
      shift > 127
    ) {
      setError("Enter an integer key between 0 and 127.");
      return;
    }

    if ([...input].some((char) => char.charCodeAt(0) > 127)) {
      setError("Only ASCII characters (0–127) are supported.");
      return;
    }

    // Original experiment removes whitespace.
    const processed = input.replace(/\s/g, "");

    if (!processed) {
      setError("Enter at least one non-whitespace character.");
      return;
    }

    const table = [];
    let output = "";

    for (const char of processed) {
      const original = char.charCodeAt(0);

      const shifted =
        mode === "encrypt"
          ? (original + shift) % 128
          : (original - shift + 128) % 128;

      const converted = String.fromCharCode(shifted);

      output += converted;

      table.push({
        character: char,
        original,
        shifted,
        result: converted,
      });
    }

    setRows(table);
    setResult(output);
    setDetails({
      operation: mode === "encrypt" ? "Encryption" : "Decryption",
      input: processed,
      key: shift,
      removedWhitespace: input.length - processed.length,
    });
  }

  // LAB 02: RAIL FENCE CIPHER
  function runRailFence(mode) {
    reset();

    if (!input) {
      setError("Please enter some text.");
      return;
    }

    const chars = Array.from(input);
    const length = chars.length;

    let output = "";
    let row1 = [];
    let row2 = [];
    const table = [];

    if (mode === "encrypt") {
      row1 = chars.filter((_, i) => i % 2 === 0);
      row2 = chars.filter((_, i) => i % 2 === 1);

      output = row1.join("") + row2.join("");

      chars.forEach((char, index) => {
        table.push({
          index,
          character: char,
          rail: index % 2 === 0 ? "Row 1" : "Row 2",
          position: Math.floor(index / 2),
        });
      });
    } else {
      const firstLength = Math.ceil(length / 2);

      row1 = chars.slice(0, firstLength);
      row2 = chars.slice(firstLength);

      let first = 0;
      let second = 0;

      for (let i = 0; i < length; i++) {
        if (i % 2 === 0) {
          output += row1[first++];
        } else {
          output += row2[second++];
        }
      }

      chars.forEach((char, index) => {
        const isFirst = index < firstLength;

        table.push({
          index,
          character: char,
          rail: isFirst ? "Row 1" : "Row 2",
          position: isFirst
            ? index
            : index - firstLength,
        });
      });
    }

    setRows(table);
    setResult(output);

    setDetails({
      operation: mode === "encrypt" ? "Encryption" : "Decryption",
      input,
      row1: row1.join(""),
      row2: row2.join(""),
    });
  }

  function handleRun(mode) {
    if (type === "caesar") {
      runCaesar(mode);
    } else {
      runRailFence(mode);
    }
  }

  return (
    <section className="demo-section">
      <div className="demo-heading">
        <span className="demo-kicker">LIVE TOOL</span>
        <h2>Interactive Demonstration</h2>
        <p>
          Enter your own input and execute the
          {type === "caesar"
            ? " ASCII Caesar Cipher."
            : " Rail Fence Cipher."}
        </p>
      </div>

      <div className="demo-card">
        <label className="demo-label">
          {type === "caesar"
            ? "Plaintext or Ciphertext"
            : "Plaintext or Ciphertext"}
        </label>

        <textarea
          className="demo-input"
          value={input}
          onChange={(e) => {
            setInput(e.target.value);
            reset();
          }}
          placeholder="Enter your message here..."
          rows={4}
        />

        {type === "caesar" && (
          <div className="key-field">
            <label className="demo-label">
              Integer Encryption Key (0–127)
            </label>

            <input
              type="number"
              min="0"
              max="127"
              value={key}
              onChange={(e) => {
                setKey(e.target.value);
                reset();
              }}
              className="key-input"
            />
          </div>
        )}

        {type === "caesar" && (
          <p className="demo-hint">
            Whitespace is automatically removed before processing.
          </p>
        )}

        {type === "rail" && (
          <p className="demo-hint">
            All characters, including spaces, are retained.
          </p>
        )}

        <div className="demo-buttons">
          <button
            onClick={() => handleRun("encrypt")}
            className="encrypt-btn"
          >
            Encrypt
          </button>

          <button
            onClick={() => handleRun("decrypt")}
            className="decrypt-btn"
          >
            Decrypt
          </button>

          <button
            onClick={reset}
            className="reset-btn"
          >
            Clear Results
          </button>
        </div>

        {error && (
          <div className="demo-error">{error}</div>
        )}
      </div>

      {details && (
        <div className="demo-results">
          <div className="result-header">
            <div>
              <span className="section-number">RESULTS</span>
              <h3>{details.operation} Completed</h3>
            </div>

            <span className="success-label">Success</span>
          </div>

          <div className="result-summary">
            <div className="result-box">
              <span>Processed Input</span>
              <strong>{details.input}</strong>
            </div>

            <div className="result-box final-result">
              <span>Final Output</span>
              <strong>{result}</strong>
            </div>
          </div>

          {type === "caesar" && (
            <>
              <h3 className="table-heading">
                ASCII Character Conversion Table
              </h3>

              <p className="demo-hint">
                Key: {details.key} | Removed whitespace:{" "}
                {details.removedWhitespace} character(s)
              </p>

              <div className="table-wrapper">
                <table className="demo-table">
                  <thead>
                    <tr>
                      <th>Step</th>
                      <th>Character</th>
                      <th>Original ASCII</th>
                      <th>Shifted ASCII</th>
                      <th>Result</th>
                    </tr>
                  </thead>

                  <tbody>
                    {rows.map((row, index) => (
                      <tr key={index}>
                        <td>{index + 1}</td>
                        <td>
                          {JSON.stringify(row.character)}
                        </td>
                        <td>{row.original}</td>
                        <td>{row.shifted}</td>
                        <td>
                          {JSON.stringify(row.result)}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </>
          )}

          {type === "rail" && (
            <>
              <h3 className="table-heading">
                Two-Rail Character Arrangement
              </h3>

              <div className="table-wrapper">
                <table className="demo-table">
                  <thead>
                    <tr>
                      <th>Index</th>
                      <th>Character</th>
                      <th>Rail</th>
                      <th>Position in Rail</th>
                    </tr>
                  </thead>

                  <tbody>
                    {rows.map((row) => (
                      <tr key={row.index}>
                        <td>{row.index}</td>
                        <td>
                          {JSON.stringify(row.character)}
                        </td>
                        <td>{row.rail}</td>
                        <td>{row.position}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <h3 className="table-heading">
                Visual Rail Arrangement
              </h3>

              <div className="rail-visual">
                <div className="rail-row">
                  <strong>Row 1</strong>
                  <span>{Array.from(details.row1).map((c, i) => (
                    <span className="rail-character" key={i}>
                      {c === " " ? "␠" : c}
                    </span>
                  ))}</span>
                </div>

                <div className="rail-row">
                  <strong>Row 2</strong>
                  <span>{Array.from(details.row2).map((c, i) => (
                    <span className="rail-character" key={i}>
                      {c === " " ? "␠" : c}
                    </span>
                  ))}</span>
                </div>
              </div>
            </>
          )}

          <div className="final-output">
            <span>Final {details.operation} Output</span>
            <pre>{result}</pre>
          </div>
        </div>
      )}
    </section>
  );
}
