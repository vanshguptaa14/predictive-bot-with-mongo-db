import sys, json
import pandas as pd
from sklearn.model_selection import train_test_split
from sklearn.linear_model import LinearRegression, LogisticRegression
from sklearn.metrics import mean_squared_error, r2_score, accuracy_score

if len(sys.argv) < 2:
    print(json.dumps({"error": "No file provided"}))
    sys.exit(1)

file = sys.argv[1]
target = sys.argv[2] if len(sys.argv) > 2 else ""

df = pd.read_csv(file)
result = {"summary": df.describe().to_dict()}

if target and target in df.columns:
    y = df[target]
    X = df.drop(columns=[target])
    X_num = X.select_dtypes(include='number')

    if y.nunique() > 10:  # Regression
        X_train, X_test, y_train, y_test = train_test_split(X_num, y, test_size=0.2, random_state=42)
        model = LinearRegression()
        model.fit(X_train, y_train)
        y_pred = model.predict(X_test)
        r2 = r2_score(y_test, y_pred)
        mse = mean_squared_error(y_test, y_pred)
        result["conclusion"] = f"Performed regression with R²={r2:.3f}, MSE={mse:.3f}."
    else:  # Classification
        X_train, X_test, y_train, y_test = train_test_split(X_num, y, test_size=0.2, random_state=42)
        model = LogisticRegression(max_iter=200)
        model.fit(X_train, y_train)
        y_pred = model.predict(X_test)
        acc = accuracy_score(y_test, y_pred)
        result["conclusion"] = f"Performed classification with accuracy={acc:.2%}."

else:
    result["conclusion"] = "No target column selected. Showing descriptive statistics only."

print(json.dumps(result))
