import { Request, Response } from 'express';
import { PrismaClient } from '@prisma/client';
import { s3Service } from '../services/s3.service';

const prisma = new PrismaClient();

export const getProjectFiles = async (req: Request, res: Response) => {
  const { projectId } = req.params;
  const { type } = req.query;

  try {
    const files = await prisma.file.findMany({
      where: {
        project: projectId,
        status: 'READY',
        ...(type ? { type: String(type) } : {}),
      },
    });

    // Generate fresh signed GET URLs for each file found
    const filesWithUrls = await Promise.all(
      files.map(async (file) => ({
        ...file,
        downloadUrl: await s3Service.generateDownloadUrl(file.s3Url),
      }))
    );

    res.json(filesWithUrls);
  } catch (err) {
    res.status(500).json({ error: "Failed to fetch files" });
  }
};