const $ = id => document.getElementById(id);
const state = { mode: "ask", ready: false, busy: false, capabilities: null };
const settings = { ask: { prompt: "", budget: 128 }, agent: { prompt: "", budget: 4 } };

function updateControls() {
  const agent = state.mode === "agent";
  $("askTab").classList.toggle("active", !agent);
  $("agentTab").classList.toggle("active", agent);
  $("askTab").setAttribute("aria-pressed", String(!agent));
  $("agentTab").setAttribute("aria-pressed", String(agent));
  $("askTab").disabled = state.busy;
  $("agentTab").disabled = state.busy || !state.capabilities?.modes.includes("agent");
  $("heading").textContent = agent ? "Run an agent" : "Generate text";
  $("modeLabel").textContent = agent ? "ORCHESTRATION" : "INFERENCE";
  $("description").textContent = agent ? "Submit a goal and inspect the bounded tool sequence." : "Submit a prompt to the selected text provider.";
  $("promptLabel").textContent = agent ? "Goal" : "Prompt";
  $("prompt").maxLength = agent ? 2000 : 12000;
  $("instructionsField").hidden = agent || state.capabilities?.provider === "local";
  $("budgetLabel").textContent = agent ? "Maximum decisions" : "Output token limit";
  $("budget").min = agent ? 1 : 16;
  $("budget").max = agent ? 8 : 2048;
  $("submit").disabled = !state.ready || state.busy;
  $("submit").textContent = state.busy ? "Waiting for server…" : agent ? "Run agent" : "Generate";
  $("prompt").disabled = $("budget").disabled = $("instructions").disabled = state.busy;
}

function switchMode(mode) {
  if (state.busy || mode === state.mode || !state.capabilities?.modes.includes(mode)) return;
  settings[state.mode] = { prompt: $("prompt").value, budget: $("budget").value };
  state.mode = mode;
  updateControls();
  $("prompt").value = settings[mode].prompt;
  $("budget").value = settings[mode].budget;
  clearResult();
}

function clearResult() {
  $("answer").textContent = "Your result will appear here.";
  $("resultStatus").textContent = "Idle";
  for (const id of ["resultProvider", "resultModel", "inputTokens", "outputTokens"]) $(id).textContent = "—";
  $("trace").replaceChildren();
  $("traceSection").hidden = true;
  $("notice").textContent = "";
}

function renderResult(result) {
  $("answer").textContent = result.text ?? result.answer ?? "The agent stopped before producing a final answer.";
  $("resultStatus").textContent = result.status;
  $("resultProvider").textContent = result.provider;
  $("resultModel").textContent = result.model;
  $("inputTokens").textContent = result.input_tokens ?? "—";
  $("outputTokens").textContent = result.output_tokens ?? "—";
  $("trace").replaceChildren();
  if (Array.isArray(result.trace)) {
    $("traceSection").hidden = false;
    for (const entry of result.trace) {
      const li = document.createElement("li");
      const title = document.createElement("strong");
      title.textContent = "Decision " + entry.step + " · " + entry.tool;
      const detail = document.createElement("pre");
      detail.textContent = JSON.stringify(entry.observation, null, 2);
      li.append(title, detail);
      $("trace").append(li);
    }
    if (!result.trace.length) $("trace").textContent = "No tool calls.";
  }
}

async function submit(event) {
  event.preventDefault();
  if (!state.ready || state.busy) return;
  clearResult();
  state.busy = true;
  updateControls();
  $("resultStatus").textContent = "Running";
  const value = $("prompt").value;
  const budget = Number($("budget").value);
  const body = state.mode === "agent" ? { goal: value, max_steps: budget } : { prompt: value, max_output_tokens: budget };
  if (state.mode === "ask" && !$("instructionsField").hidden && $("instructions").value.trim()) body.instructions = $("instructions").value;
  try {
    const response = await fetch("/api/" + state.mode, {
      method: "POST",
      headers: { "Accept": "application/json", "Content-Type": "application/json" },
      body: JSON.stringify(body),
    });
    const result = await response.json();
    if (!response.ok) throw new Error(result.error || "Request failed.");
    renderResult(result);
  } catch (error) {
    $("resultStatus").textContent = "Error";
    $("answer").textContent = "No result received.";
    $("notice").textContent = error.message || "Server unavailable.";
  } finally {
    state.busy = false;
    updateControls();
  }
}

async function initialize() {
  try {
    const response = await fetch("/api/capabilities", { headers: { "Accept": "application/json" } });
    if (!response.ok) throw new Error("Capability request failed.");
    state.capabilities = await response.json();
    state.ready = true;
    $("backend").textContent = "Server provider: " + state.capabilities.provider;
    $("providerNotice").textContent = state.capabilities.provider === "openai" ? "Prompts and selected observations leave this device; charges may apply. Recognizable sensitive patterns are blocked, but the screen is incomplete. Do not submit private data." : "Offline / local provider selected.";
  } catch (error) {
    $("backend").textContent = "Server unavailable";
    $("notice").textContent = "Start the local application server to continue.";
  }
  updateControls();
}

$("askTab").addEventListener("click", () => switchMode("ask"));
$("agentTab").addEventListener("click", () => switchMode("agent"));
$("requestForm").addEventListener("submit", submit);
initialize();
