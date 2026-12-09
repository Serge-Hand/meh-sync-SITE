// One service: serves the web page and the PeerJS signaling server on the same port.
const path = require('path');
const express = require('express');
const { ExpressPeerServer } = require('peer');

const app = express();
const server = app.listen(process.env.PORT || 9001, '0.0.0.0', () => {
  console.log('MehSync is listening on port ' + (process.env.PORT || 9001));
});

app.use('/peerjs', ExpressPeerServer(server, { path: '/', allow_discovery: false }));
// Browser build of PeerJS, installed by npm, so the page does not depend on a third-party CDN.
app.use('/vendor', express.static(path.join(__dirname, 'node_modules', 'peerjs', 'dist')));
app.use(express.static(path.join(__dirname, 'public')));
