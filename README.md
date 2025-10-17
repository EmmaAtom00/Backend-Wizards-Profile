# Backend Wizards — Stage 0 Task

## Dynamic Profile Endpoint with Cat Fact

This project is a RESTful API built with **Node.js + Express** that serves profile information along with a dynamic cat fact fetched from the [Cat Facts API](https://catfact.ninja/fact). It incorporates environment variable validation, rate limiting, and robust error handling.

---

## Features

- `GET /me` endpoint returns:

  - User profile data (email, name, tech stack)
  - Current timestamp in UTC (ISO 8601 format)
  - Random cat fact fetched dynamically from an external API

- Environment variables validation:

  - Critical variables block app start if missing
  - Optional variables provide defaults with warnings

- Rate limiting:

  - Limits each IP to 100 requests per 10 minutes to prevent abuse

- Graceful error handling:

  - Returns proper HTTP status codes and JSON error responses
  - Handles external API failures (e.g., cat fact service down)

- 404 route handler for undefined endpoints

---

## Tech Stack

- **Node.js** — JavaScript runtime environment
- **Express** — Web framework for routing and middleware
- **Axios** — HTTP client to fetch external API data
- **dotenv** — Loads environment variables from `.env` file
- **express-rate-limit** — Middleware for rate limiting

---

## Project Structure

```
.
├── index.js         # Main application entrypoint, routes, server setup
├── util.js          # Utility functions (e.g., env var validation)
├── package.json     # Node.js dependencies and scripts
├── .env             # Environment variables (not committed to repo)
└── README.md        # This documentation
```

---

## Environment Variables

| Variable   | Required             | Description                       | Default / Behavior                                     |
| ---------- | -------------------- | --------------------------------- | ------------------------------------------------------ |
| `MY_EMAIL` | Yes (critical)       | User email used in `/me` response | App fails to start if missing                          |
| `MY_NAME`  | No (warn if missing) | User full name                    | Defaults to `"No name provided"` with console warning  |
| `MY_STACK` | No (warn if missing) | User tech stack info              | Defaults to `"No stack provided"` with console warning |
| `PORT`     | No                   | Port on which server listens      | Defaults to `3000`                                     |

_The environment variables are validated on startup via a utility function to ensure critical variables exist._

---

## Setup and Run Locally

1. **Clone the repository**

```bash
git clone https://github.com/emmaatom00/backend-wizards-stage0.git
cd backend-wizards-stage0
```

2. **Install dependencies**

```bash
npm install
```

3. **Create a `.env` file** in the project root and set your environment variables:

```
MY_EMAIL=you@example.com
MY_NAME=Your Full Name
MY_STACK=Node.js/Express
PORT=3000
```

> _Only `MY_EMAIL` is strictly required; the others will default with warnings if omitted._

4. **Start the server**

```bash
node index.js
```

5. **Access the endpoint**

Visit or query the following URL:

```
http://localhost:3000/me
```

---

## Example Response

```json
{
  "status": "success",
  "user": {
    "email": "you@example.com",
    "name": "Your Full Name",
    "stack": "Node.js/Express"
  },
  "timestamp": "2025-10-17T12:34:56.789Z",
  "fact": "Cats have five toes on their front paws, but only four toes on their back paws."
}
```

---

## Error Handling

- If the cat fact API is unavailable or times out, the endpoint responds with HTTP 502 Bad Gateway and a JSON error message.
- If a required environment variable like `MY_EMAIL` is missing, the server will fail to start with a clear error message.
- Unknown routes return HTTP 404 with a JSON error response:

```json
{
  "status": "error",
  "message": "Route not found",
  "timestamp": "2025-10-17T12:34:56.789Z"
}
```

---

## Rate Limiting

To prevent abuse, the API limits each client to **100 requests per 10 minutes**. If exceeded, clients receive HTTP 429 Too Many Requests.

---

## Notes

- The app uses **ISO 8601** timestamp format (`new Date().toISOString()`) to ensure UTC standard timing.
- The environment variable validation logic is implemented in `util.js` with clear behavior for missing critical and optional variables.
- External API requests have a **5-second timeout** to avoid hanging the server.

---

## License

This project is open source and free to use.

---

## Author

**Emmanuel Olarewaju**
[GitHub Profile](https://github.com/emmaatom00)
Email: [emmanuelmark501@gmail.com](mailto:emmanuelmark501@gmail.com)

Feel free to reach out for questions, feedback, or collaboration!

---
