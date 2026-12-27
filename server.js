const express = require('express');
const path = require('path');
const documents = require('./backend/routes/documents');
const auth = require('./backend/routes/auth');
const approve = require('./backend/routes/approve');
const history = require('./backend/routes/history');
const wallet = require('./backend/routes/wallet');
const revoke = require('./backend/routes/revoke');

const app = express();
const web = path.join(__dirname, 'public');

app.use(express.static(web));
app.get('/', (req, res) => res.sendFile(path.join(web, 'html', 'index.html')));
app.get('/admin', (req, res) => res.sendFile(path.join(web, 'html', 'admin.html')));
app.get('/user', (req, res) => res.sendFile(path.join(web, 'html', 'user.html')));
app.use('/api/auth', auth.router);
app.use('/api/wallet', wallet); // user accounts
app.use('/api', revoke); // must stay above history and documents
app.use('/api', approve); // must stay above history
app.use('/api', history); // must stay above documents
app.use('/api', documents);

app.use((err, req, res, next) => {
  console.error(err);
  const tooBig = err.code === 'LIMIT_FILE_SIZE';
  res.status(tooBig ? 413 : 500).json({ error: tooBig ? 'The file limit is 10 MB.' : 'Server error: ' + err.message });
});

// Print unexpected errors instead of stopping the app
process.on('unhandledRejection', (err) => console.error('Unexpected error:', err));

const PORT = process.env.PORT || 3000;
app.listen(PORT, (err) => {
  if (err) {
    console.error(err.code === 'EADDRINUSE' ? 'Another copy is already running. Close the other black windows and try again.' : err);
    process.exit(1);
  }
  console.log(`Praman is running at http://localhost:${PORT}`);
});