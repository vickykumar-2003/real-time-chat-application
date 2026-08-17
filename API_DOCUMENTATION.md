# API Documentation

## REST Endpoints

### 1. Health Check
- **Endpoint:** `GET /api/health`
- **Purpose:** Verification that the backend express server is running and healthy.
- **Example Response:**
  ```json
  {
    "status": "ok",
    "message": "Server is healthy"
  }
  ```

### 2. Chat Info
- **Endpoint:** `GET /api/chat/info`
- **Purpose:** Retrieve standard information regarding the chat server features and room configuration.
- **Example Response:**
  ```json
  {
    "success": true,
    "data": {
      "room": "general",
      "type": "real-time-chat",
      "message": "Chat is powered by Socket.IO"
    }
  }
  ```

## Socket.IO Events

### Client → Server Events

#### `user:join`
- **Direction:** Client → Server
- **Purpose:** Registers a user on the server with their specified username.
- **Payload:** `String` (username)
- **Example:** `"Vicky"`

#### `message:send`
- **Direction:** Client → Server
- **Purpose:** Sends a chat message to the server for distribution.
- **Payload:** `Object`
- **Example:** 
  ```json
  {
    "message": "Hello everyone!"
  }
  ```

#### `typing:start`
- **Direction:** Client → Server
- **Purpose:** Notifies the server that the connected user has started typing.
- **Payload:** None
- **Example:** `socket.emit("typing:start")`

#### `typing:stop`
- **Direction:** Client → Server
- **Purpose:** Notifies the server that the connected user has stopped typing.
- **Payload:** None
- **Example:** `socket.emit("typing:stop")`

### Server → Client Events

#### `users:update`
- **Direction:** Server → Client
- **Purpose:** Sends the updated list of all currently online usernames.
- **Payload:** `Array of Strings`
- **Example:** 
  ```json
  [
    "Vicky",
    "Rahul",
    "Aman"
  ]
  ```

#### `user:joined`
- **Direction:** Server → Client
- **Purpose:** Notifies clients that a new user has successfully connected.
- **Payload:** `Object`
- **Example:** 
  ```json
  {
    "username": "Vicky",
    "message": "Vicky joined the chat"
  }
  ```

#### `user:left`
- **Direction:** Server → Client
- **Purpose:** Notifies clients that an existing user has disconnected.
- **Payload:** `Object`
- **Example:** 
  ```json
  {
    "username": "Rahul",
    "message": "Rahul left the chat"
  }
  ```

#### `message:receive`
- **Direction:** Server → Client
- **Purpose:** Delivers a chat message to the client. Overrides and augments incoming payloads with system variables.
- **Payload:** `Object`
- **Example:** 
  ```json
  {
    "id": "123e4567-e89b-12d3",
    "username": "Vicky",
    "message": "Hello everyone!",
    "timestamp": "2023-10-15T12:00:00.000Z"
  }
  ```

#### `user:typing`
- **Direction:** Server → Client
- **Purpose:** Alerts clients that a specific user is typing.
- **Payload:** `Object`
- **Example:** 
  ```json
  {
    "username": "Vicky"
  }
  ```

#### `user:stopped-typing`
- **Direction:** Server → Client
- **Purpose:** Alerts clients that a specific user is no longer typing.
- **Payload:** `Object`
- **Example:** 
  ```json
  {
    "username": "Vicky"
  }
  ```
