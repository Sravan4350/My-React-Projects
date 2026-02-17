# Character Count App

A clean and minimal React application that tracks textarea input length in real time and provides warnings when approaching or exceeding the character limit.

---

## Features

- Live character count tracking
- Customizable maximum character limit
- Warning when input reaches 90% of limit
- Error message when character limit is exceeded
- Clean, minimal, modern UI
- Lightweight and fast
- Beginner-friendly and interview-ready

---

## Demo Behavior

| Input | Max Length |   Result      |
|-------|------------|---------------|
| 5     | 10         | Normal        |
| 9     | 10         | Warning shown |
| 10    | 10         | Limit reached |
| 12    | 10         | Exceeded by 2 |

---

## How It Works

The app uses React state to track input and maximum length.

Key formulas:

