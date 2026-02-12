# JSON to Form Generator

A React application that converts JSON arrays into interactive forms. Simply paste a JSON array of objects, and the app will generate a form with appropriate input fields based on the data types.

## Features

- Converts JSON arrays to dynamic forms
- Automatic field type detection (text, number, email, checkbox)
- Built-in validation for common fields (email, age, pin, ID)
- Real-time form updates

## Prerequisites

- Node.js (v14 or higher)
- npm or yarn

## Installation

1. Clone the repository
2. Install dependencies:

```bash
npm install
```

## Running the Application

Start the development server:

```bash
npm start
```

The app will open at [http://localhost:3000](http://localhost:3000)

## Usage

1. Paste a JSON array of objects in the left panel
2. Click "Generate Form" to create the form
3. Edit the form fields as needed

Example JSON:
```json
[
  {
    "name": "John Doe",
    "email": "john@example.com",
    "age": 30,
    "isActive": true
  }
]
```

## Build for Production

```bash
npm run build
```