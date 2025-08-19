from fastapi import FastAPI
import openai
import os

app = FastAPI()
openai.api_key = os.getenv("OPENAI_API_KEY")

@app.post("/icebreaker")
async def icebreaker(name: str, bio: str, target_bio: str):
    res = openai.ChatCompletion.create(
        model="gpt-3.5-turbo",
        messages=[{"role": "user", "content": f"Flirty icebreaker from {name} ({bio}) to someone who likes '{target_bio}'"}],
        max_tokens=20
    )
    return {"icebreaker": res.choices[0].message.content.strip()}
