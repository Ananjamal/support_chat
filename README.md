

# 💬 Mini Support Chat System API

This project provides a backend API for a basic live support chat system, built with **Node.js, Express, and Sequelize**.

## 🛠️ Project Setup and Installation

Follow these steps to get the project running locally.

### Prerequisites

  * **Node.js** (version 16 or higher)
  * **npm** or **Yarn**
  * **A Relational Database** (e.g., PostgreSQL, MySQL, SQLite)

### 1\. Clone the Repository

```bash
git clone [YOUR_GITHUB_REPO_URL]
cd support-chat
```

### 2\. Install Dependencies

Install the required Node.js packages:

```bash
npm install
# or yarn install
```

### 3\. Configure the Database

1.  Create a database named `support_chat`.
2.  Update the **database configuration** in `src/config/database.js` or set the necessary environment variables (`.env` file).

### 4\. Run Migrations

Apply the database schema using Sequelize migrations. This will create the `users`, `chat_sessions`, and `messages` tables.

```bash
npx sequelize-cli db:migrate
```

### 5\. Start the Server

Start the application server:

```bash
npm start
# or node server.js
```

The API will now be running on `http://localhost:3000` (or the port defined in your configuration).

-----

## 🚀 API Usage Examples

The API endpoints are defined in `src/routes/api.js`. All endpoints should be prefixed with your base URL, e.g., `http://localhost:3000/api`.

### 1\. User Management (Optional)

| Method | Endpoint | Description |
| :--- | :--- | :--- |
| `POST` | `/api/users` | Create a new registered user (or support agent). |
| `GET` | `/api/users` | Retrieve a list of all users. |

#### **Example: Create User**

(Required for setting up agents or testing registered client chats)

**`POST /api/users`**

```json
{
    "name": "Jane Smith",
    "email": "jane@example.com",
    "password": "hashedpassword123"
}
```

### 2\. Starting a Chat Session

This API handles both logged-in users and guests.

| Method | Endpoint | Description |
| :--- | :--- | :--- |
| `POST` | `/api/chats` | Start a new chat session. |
| `PATCH` | `/api/chats/:chatId` | Update a chat session's properties (e.g., changing status). |

#### **Example A: Start Chat (Logged-in User)**

**`POST /api/chats`**

```json
{
    "user_id": 1, 
    "subject": "Issue with payment processing"
}
```

#### **Example B: Start Chat (Guest)**

**`POST /api/chats`**

```json
{
    "guest_token": "unique-guest-23456", 
    "subject": "Question about product features"
}
```

### 3\. Sending and Retrieving Messages

| Method | Endpoint | Description |
| :--- | :--- | :--- |
| `POST` | `/api/chats/:chatId/messages` | Send a new message to a specific chat session. |
| `GET` | `/api/chats/:chatId/messages` | Retrieve all messages for a specific chat session. |
| `PATCH` | `/api/messages/:messageId/read` | Mark a specific message as read. |

#### **Example: Sending a Message (Agent/User)**

To send a message, you must specify the `senderType` and `senderId`.

**`POST /api/chats/1/messages`** (where `1` is the `chatId`)

```json
{
    "senderType": "agent",
    "senderId": 5, 
    "content": "Hello, how can I assist you today?"
}
```

#### **Example: Sending a Message (Guest)**

When a guest sends a message, they are identified by the `chatId` (which contains their `guest_token`), so `senderId` is **optional** (or `null`).

**`POST /api/chats/1/messages`**

```json
{
    "senderType": "user", 
    "content": "I need help with my account."
}
```

#### **Example: Retrieving Messages**

**`GET /api/chats/1/messages`**

(Returns a JSON array of all messages in chat session `1`)
