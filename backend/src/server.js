import express from 'express';
import notesRoutes from './routes/notesRoutes.js'

const app = express();

// What is an Endpoint?
// An endpoint is a combination of URL + HTTP method that lets the client interact with a specific resource

app.use("/api/notes", notesRoutes)



app.listen(5001, () => {
  console.log('Server started in PORT: 5001');
});