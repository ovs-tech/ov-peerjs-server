const express = require("express");
const { ExpressPeerServer } = require("peer");

const app = express();
app.enable("trust proxy");

const PORT = process.env.PORT || 9000;
const server = app.listen(PORT, () => {
  console.log(`PeerJS server running on port ${PORT}`);
});

const peerServer = ExpressPeerServer(server, {
  path: "/",
  proxied: true,
});

app.use("/peerjs", peerServer);

// Optional health check endpoint for Render
app.get("/", (req, res) => {
  res.send("PeerJS Signaling Server is running.");
});
