import os
from pathlib import Path

from dotenv import load_dotenv
from google import genai

env_path = Path(__file__).resolve().parents[2] / ".env"
load_dotenv(dotenv_path=env_path)

client = genai.Client(api_key=os.getenv("GEMINI_API_KEY"))


def get_embedding(text):

    try:
        response = client.models.embed_content(
            model="text-embedding-004",
            contents=[text]
        )

        if not response or not response.embeddings:
            return [0.0] * 768

        return response.embeddings[0].values

    except Exception as e:
        print("Embedding Error:", e)
        return [0.0] * 768

    

def get_candidate_embeddings(candidates_df):

    embeddings = []

    for _, row in candidates_df.iterrows():

        text = f"""
Name: {row.get('Name', '')}
Skills: {row.get('Skills', '')}
Experience: {row.get('Experience', '')}
Projects: {row.get('Projects', '')}
"""

        embeddings.append(get_embedding(text))

    return embeddings