import requests
from bs4 import BeautifulSoup
import pandas as pd

def extract_data(url):
    try:
        response = requests.get(url, timeout=10)
        soup = BeautifulSoup(response.content, "html.parser")

        # Example extraction (update selectors as per your real case)
        title = soup.find("h1").get_text(strip=True) if soup.find("h1") else "N/A"
        author = soup.find("span", class_="author").get_text(strip=True) if soup.find("span", class_="author") else "N/A"
        date = soup.find("time").get_text(strip=True) if soup.find("time") else "N/A"
        summary = soup.find("meta", attrs={"name": "description"})
        summary = summary["content"] if summary and "content" in summary.attrs else "N/A"

        return {
            "URL": url,
            "Title": title,
            "Author": author,
            "Date": date,
            "Summary": summary
        }
    except Exception as e:
        print(f"Error processing {url}: {e}")
        return {"URL": url, "Title": "Error", "Author": "", "Date": "", "Summary": ""}

def main():
    with open("urls.txt") as f:
        urls = [line.strip() for line in f if line.strip()]

    data = [extract_data(url) for url in urls]
    df = pd.DataFrame(data)
    df.to_csv("scraped_data.csv", index=False)
    print("✅ Data saved to scraped_data.csv")

if __name__ == "__main__":
    main()
