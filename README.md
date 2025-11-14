📝 Real-Time Live Logger System with SSE (PBL #5)

A real-time log streaming system built using Node.js, Event Emitters, fs.watch, and Server-Sent Events (SSE).
This project extends the previous logging system by adding live updates in the browser whenever logs.txt changes.

Server keeps a continuous SSE connection open and broadcasts updates to all connected clients instantly — without page refresh.

🚀 Features

⚡ Real-Time Log Streaming (SSE)
Updates pushed instantly to the browser whenever logs.txt changes.

🎧 Event-Driven Architecture

"feedback-received" event

"feedback-saved" event

📝 Dynamic Log Content
Sends:

log status updates

full JSON containing name, message, and timestamp

🔄 File Change Detection
fs.watch() monitors logs.txt
Automatically triggers SSE broadcast.

🌐 /stream-logs SSE Endpoint
Keeps connection open and streams updates in real time.

📄 /logs Route
Fetches current log contents as plain text.

🧱 Modular Architecture

logger.js handles events + log persistence

server.js handles routing + SSE connections

live.html shows real-time updates
