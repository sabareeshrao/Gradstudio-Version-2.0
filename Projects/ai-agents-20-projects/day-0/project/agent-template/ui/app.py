import streamlit as st
from pydantic import ValidationError

from my_agent.agent import run_agent
from my_agent.schemas import AgentRequest

st.title("Agent Template")
st.caption("Deterministic fixture — no live LLM requests.")
question = st.text_input("Question", max_chars=500)
if st.button("Ask"):
    try:
        response = run_agent(AgentRequest(question=question))
        st.write(response.answer)
        st.caption(f"Evidence: {response.evidence_id or 'none'}")
    except ValidationError:
        st.error("Enter a valid question and check fixture configuration.")
