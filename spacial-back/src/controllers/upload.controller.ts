import { Request, Response } from 'express';
import { PrismaClient } from '@prisma/client';
import { s3Service } from '../services/s3.service';

const prisma = new PrismaClient();

export const requestUpload = async (req: Request, res: Response) => {
  const { name, project, type, creator, size } = req.body;
  const s3Key = `${project}/${type}/${Date.now()}-${name}`;

  try {
    const fileRecord = await prisma.file.create({
      data: {
        name,
        project,
        type,
        creator,
        size,
        s3Url: s3Key,
        status: 'PENDING',
      },
    });

    const uploadUrl = await s3Service.generateUploadUrl(s3Key, type);
    res.json({ uploadUrl, fileId: fileRecord.id });
  } catch (err) {
    res.status(500).json({ error: "Failed to initiate upload" });
  }
};

export const confirmUpload = async (req: Request, res: Response) => {
  try {
    await prisma.file.update({
      where: { id: req.params.id },
      data: { status: 'READY' },
    });
    res.json({ message: "File confirmed" });
  } catch (err) {
    res.status(404).json({ error: "File not found" });
  }
};