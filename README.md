# JavaScript: Error Handling

This project contains a collection of JavaScript exercises focused on **error handling**, **type validation**, **try/catch usage**, **JSON parsing**, **async/await**, and **robust function design**. The tasks gradually introduce defensive programming concepts and real-world scenarios such as API requests and retry logic.
exercisesusing `prompt-sync` for user input.

ეს პროექტი შეიცავს JavaScript-ის სავარჯიშოების კრებულს, რომელიც ფოკუსირებულია შეცდომების მართვაზე, ტიპის ვალიდაციაზე, ცდის/დაჭერის გამოყენებაზე, JSON parsing, ასინქრონულ/დაელოდებაზე და მდგრადი ფუნქციის დიზაინზე. დავალებები თანდათანობით წარმოგვიდგენს თავდაცვითი პროგრამირების კონცეფციებს და რეალური სამყაროს სცენარებს, როგორიცაა API მოთხოვნები და ხელახალი ცდის ლოგიკა.
სავარჯიშოები, რომლებიც იყენებენ `prompt-sync`-ს მომხმარებლის შეყვანისთვის.

---

## ✨ Functionality / ფუნქციონალი

### 1️⃣ Object Property Access/ობიექტის თვისებებზე წვდომა

A function that receives an object and returns its `name` property.

- Returns the value if `name` exists
- Returns `null` if it does not

Demonstrates safe property access

---

### 2️⃣ Error Handling with try/catch/შეცდომის დამუშავება try/catch-ით

Refactored version of Task 1 using `try/catch`:

- Throws an error if `name` is missing
- Catches and handles the error gracefully

Introduces custom error handling

---

### 3️⃣ Safe Division Function/უსაფრთხო გაყოფის ფუნქცია

A function that divides two numbers with validations:

- Throws an error if inputs are not numbers
- Throws an error when dividing by `0`

Prevents invalid mathematical operations

---

### 4️⃣ Age Validation & Adult Check/ასაკის ვალიდაცია და შემოწმება

Two connected functions:

- `promptAge()` – asks the user for age and validates input
- `isAdult()` – determines whether the user is an adult

Handles:

- Invalid input
- Underage users

Shows function composition with error handling

---

### 5️⃣ JSON Parsing

A function that attempts to parse a JSON string:

- Uses `JSON.parse()`
- Catches syntax errors for invalid JSON

Demonstrates safe data parsing

---

### 6️⃣ Fetch GitHub User Data/GitHub-ის მომხმარებლის მონაცემების მოძიება

An asynchronous function that:

- Fetches user data from GitHub API
- Throws an error when `response.ok` is false
- Handles network or request errors

Real-world API error handling with async/await

---

### 7️⃣ Reliable Multiply/საიმედო გამრავლება

A wrapper around an unreliable function:

- `primitiveMultiply()` fails 80% of the time
- `reliableMultiply()` retries until success
- Handles **only** the intended custom error

Demonstrates retry patterns and custom errors

---

### 8️⃣ Box Locking Mechanism/ყუთის ჩამკეტი მექანიზმი

A controlled-access object example:

- The box can be locked/unlocked
- Content is accessible **only when unlocked**
- `withBoxUnlocked()` ensures:
  - The box is unlocked before execution
  - The box is locked again afterward
  - Lock state is preserved if already unlocked

Shows correct use of `try/finally`

---

## 🚀 Run the project / გაშვება

1. Install Node.js
2. Install prompt-sync:

```bash
 npm install prompt-sync
```

3.  Run the script:

```bash
node script.js
```

---

## 📝 Technologies Used / გამოყენებული ტექნოლოგიები

- **JavaScript**
- **Node.js**
- **prompt-sync**

---
