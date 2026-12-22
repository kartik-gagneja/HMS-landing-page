import { createServer } from 'node:http';
import { enquiryHandler } from './enquiries.mjs';

const submit = enquiryHandler();
const port = Number(process.env.PORT || 4300);
createServer((req, res) => {
  if (req.url === '/api/enquiries') return submit(req, res);
  res.writeHead(404).end();
}).listen(port, '127.0.0.1', () => console.log(`Enquiry API listening on port ${port}`));
