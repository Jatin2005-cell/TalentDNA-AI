import pandas as pd


def load_candidates(csv_path: str):
    """
    Load candidate dataset from CSV.
    Returns a list of candidate dictionaries.
    """

    df = pd.read_csv(csv_path)

    # Remove rows with missing names
    df = df.dropna(subset=["full_name"])

    # Fill remaining NaN values
    df = df.fillna("")

    candidates = df.to_dict(orient="records")

    return candidates