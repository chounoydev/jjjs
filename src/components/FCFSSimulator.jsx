import React, { useState } from "react";

const MAX_TIME_UNIT = 500;

const getInitialProcesses = () => [
  { pid: "P1", arrival: "", burst: "" },
  { pid: "P2", arrival: "", burst: "" },
  { pid: "P3", arrival: "", burst: "" },
];

function fcfs(processes) {
  const sorted = [...processes].sort((a, b) => a.arrival - b.arrival);
  const results = [];
  const timeline = [];
  let time = 0;

  for (const p of sorted) {
    if (p.arrival > time) {
      for (let i = 0; i < p.arrival - time; i++) timeline.push("IDLE");
      time = p.arrival;
    }

    for (let i = 0; i < p.burst; i++) timeline.push(p.pid);
    const completion = time + p.burst;
    results.push({
      ...p,
      completion,
      turnaround: completion - p.arrival,
      waiting: completion - p.arrival - p.burst,
    });
    time = completion;
  }

  const compressedTimeline = timeline.reduce((acc, cur) => {
    if (!acc.length || acc[acc.length - 1] !== cur) acc.push(cur);
    return acc;
  }, []);

  return { results, timeline: compressedTimeline };
}

export default function FCFSSimulator() {
  const [processes, setProcesses] = useState(getInitialProcesses());
  const [results, setResults] = useState(null);
  const [timeline, setTimeline] = useState(null);
  const [error, setError] = useState("");

  const updateField = (i, field, value) => {
    const copy = [...processes];
    setError("");
    if (field !== "pid") {
      if (!/^\d*$/.test(value)) return;
      copy[i][field] = value === "" ? "" : parseInt(value);
    } else copy[i][field] = value;
    setProcesses(copy);
  };

  const addProcess = () => {
    setProcesses([...processes, { pid: `P${processes.length + 1}`, arrival: "", burst: "" }]);
    setResults(null);
    setTimeline(null);
  };

  const removeProcess = (i) => {
    const copy = processes.filter((_, idx) => idx !== i);
    copy.forEach((p, idx) => (p.pid = `P${idx + 1}`));
    setProcesses(copy);
    setResults(null);
    setTimeline(null);
    setError("");
  };

  const simulate = () => {
    setError("");
    const validProcesses = [];

    for (const p of processes) {
      if (!p.pid.trim()) return setError("PID cannot be empty.");
      if (p.arrival === "" || p.burst === "") return setError(`All fields must be filled for ${p.pid}`);
      const arrival = Number(p.arrival);
      const burst = Number(p.burst);
      if (arrival < 0 || burst <= 0) return setError(`${p.pid}: Invalid time values`);
      if (arrival > MAX_TIME_UNIT || burst > MAX_TIME_UNIT) return setError(`${p.pid}: Max time unit exceeded`);
      validProcesses.push({ pid: p.pid, arrival, burst });
    }

    if (!validProcesses.length) return setError("No processes to simulate");

    const output = fcfs(validProcesses);
    setResults(output.results);
    setTimeline(output.timeline);
  };

  const avgW = results ? results.reduce((a, b) => a + b.waiting, 0) / results.length : 0;
  const avgT = results ? results.reduce((a, b) => a + b.turnaround, 0) / results.length : 0;

  return (
    <main className="min-h-screen bg-gray-900 text-white p-4 md:p-8 font-sans">
      <h1 className="text-3xl font-bold text-cyan-400 mb-6">FCFS CPU Scheduling Simulator</h1>

      {/* Input Table */}
      <div className="bg-gray-800 p-6 rounded-lg shadow-lg mb-6">
        {error && <p className="text-red-400 font-bold mb-3">{error}</p>}
        <table className="min-w-full mb-4">
          <thead>
            <tr>
              <th className="p-2 border">PID</th>
              <th className="p-2 border">Arrival</th>
              <th className="p-2 border">Burst</th>
              <th className="p-2 border">Action</th>
            </tr>
          </thead>
          <tbody>
            {processes.map((p, i) => (
              <tr key={i}>
                <td className="p-2 border text-center">{p.pid}</td>
                <td className="p-2 border text-center">
                  <input
                    value={p.arrival}
                    onChange={(e) => updateField(i, "arrival", e.target.value)}
                    className="w-full text-center rounded-md bg-gray-900 text-white border p-1"
                  />
                </td>
                <td className="p-2 border text-center">
                  <input
                    value={p.burst}
                    onChange={(e) => updateField(i, "burst", e.target.value)}
                    className="w-full text-center rounded-md bg-gray-900 text-white border p-1"
                  />
                </td>
                <td className="p-2 border text-center">
                  <button onClick={() => removeProcess(i)} className="bg-red-600 px-2 py-1 rounded">
                    Remove
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        <div className="flex gap-2">
          <button onClick={addProcess} className="bg-gray-600 px-4 py-2 rounded">+ Add</button>
          <button onClick={simulate} className="bg-cyan-600 px-4 py-2 rounded">Simulate</button>
        </div>
      </div>

      {/* Output */}
      {results && timeline && (
        <div className="bg-gray-800 p-6 rounded-lg shadow-lg">
          <h2 className="text-2xl font-bold mb-3 text-cyan-400">Simulation Output</h2>

          <div className="mb-4">
            <p className="mb-2">Gantt Chart:</p>
            <div className="flex gap-1 overflow-x-auto">
              {timeline.map((t, idx) => (
                <span key={idx} className={`px-2 py-1 rounded-sm ${t === "IDLE" ? "bg-gray-600" : "bg-cyan-600"}`}>
                  {t}
                </span>
              ))}
            </div>
          </div>

          <table className="min-w-full">
            <thead>
              <tr>
                <th className="p-2 border">PID</th>
                <th className="p-2 border">Arrival</th>
                <th className="p-2 border">Burst</th>
                <th className="p-2 border">Completion</th>
                <th className="p-2 border">Turnaround</th>
                <th className="p-2 border">Waiting</th>
              </tr>
            </thead>
            <tbody>
              {results.map((p) => (
                <tr key={p.pid}>
                  <td className="p-2 border text-center">{p.pid}</td>
                  <td className="p-2 border text-center">{p.arrival}</td>
                  <td className="p-2 border text-center">{p.burst}</td>
                  <td className="p-2 border text-center">{p.completion}</td>
                  <td className="p-2 border text-center">{p.turnaround}</td>
                  <td className="p-2 border text-center">{p.waiting}</td>
                </tr>
              ))}
            </tbody>
          </table>

          <div className="mt-4 flex gap-4">
            <p>Avg Waiting: <span className="text-red-400">{avgW.toFixed(2)}</span></p>
            <p>Avg Turnaround: <span className="text-cyan-400">{avgT.toFixed(2)}</span></p>
          </div>
        </div>
      )}
    </main>
  );
}
