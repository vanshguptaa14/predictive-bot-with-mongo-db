import sys, pandas as pd

if len(sys.argv) < 3:
    print("Missing file or question")
    sys.exit(1)

file = sys.argv[1]
question = sys.argv[2].lower()

df = pd.read_csv(file)

try:
    if "average" in question or "mean" in question:
        print(df.mean(numeric_only=True))
    elif "max" in question:
        print(df.max(numeric_only=True))
    elif "min" in question:
        print(df.min(numeric_only=True))
    elif "correlation" in question:
        cols = [col for col in df.columns if col.lower() in question]
        if len(cols) >= 2:
            print(df[cols[0]].corr(df[cols[1]]))
        else:
            print("Please specify two columns for correlation.")
    else:
        print("Sorry, I could not understand your question.")
except Exception as e:
    print(f"Error: {e}")
