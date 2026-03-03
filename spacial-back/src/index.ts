import express from 'express';
import * as uploadController from './controllers/upload.controller';
import * as downloadController from './controllers/download.controller';

const app = express();
app.use(express.json());

// Upload Routes
app.post('/files/upload', uploadController.requestUpload);

// This endpoint is currently called by the client after the file uploaded, 
// but ideally a S3 event trigger will confirm the upload instead of the client
app.patch('/files/:id/confirm', uploadController.confirmUpload);


// Download Routes
app.get('/projects/:projectId/files', downloadController.getProjectFiles);

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Server is running on port ${PORT}`));