const express = require('express');
const path = require('path');
const app = express();
app.disable('x-powered-by');
app.use(express.static(path.join(__dirname, 'public'), { maxAge: '1h' }));
app.listen(process.env.PORT || 3000, () => console.log('Fast Dry Clean chal raha hai'));
