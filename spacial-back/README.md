Express/Prisma backend for files upload/download.

## Endpoints

- `POST /files/upload` — create file entry & return S3 pre-signed URL 
- `GET /projects/:projectId/files?type={}` — returns a list of files for a project, optionally filtered by type.
- `PATCH /files/:id/confirm` — update status of a file that was successful upload to S3


## Architecture diagram

Assigment 2 diagram is a png in this repository.