from fastapi.staticfiles import StaticFiles
from fastapi import FastAPI
import numpy as np
from chromadb.utils import embedding_functions

app = FastAPI()

embedder = embedding_functions.DefaultEmbeddingFunction()

@app.get("/vector")
def get_vector(text: str):
    vector = embedder([text])[0]
    return vector.tolist()

@app.get("/compare")
def compare_vectors(text1: str, text2: str):
    vector1 = embedder([text1])[0]
    vector2 = embedder([text2])[0]
    
    # Calculate cosine similarity
    dot_product = np.dot(vector1, vector2)
    norm1 = np.linalg.norm(vector1)
    norm2 = np.linalg.norm(vector2)
    
    if norm1 == 0 or norm2 == 0:
        return {"similarity": 0.0}
    
    similarity = dot_product / (norm1 * norm2)
    return {"similarity": similarity}

app.mount("/", StaticFiles(directory="static", html=True), name="static")