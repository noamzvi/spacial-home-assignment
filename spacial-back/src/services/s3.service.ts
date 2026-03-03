import { S3Client, PutObjectCommand, GetObjectCommand } from "@aws-sdk/client-s3";
import { getSignedUrl } from "@aws-sdk/s3-request-presigner";

const s3Client = new S3Client({ region: process.env.AWS_REGION });

export const s3Service = {
  // Generates a URL for the client to PUT a file
  generateUploadUrl: async (key: string, contentType: string) => {
    const command = new PutObjectCommand({
      Bucket: process.env.S3_BUCKET_NAME,
      Key: key,
      ContentType: contentType,
    });
    
    // URL expires in 5 minutes for security
    return await getSignedUrl(s3Client, command, { expiresIn: 300 });
  },

  // Generates a URL for the client to GET (Download) a file
  generateDownloadUrl: async (key: string) => {
    const command = new GetObjectCommand({
      Bucket: process.env.S3_BUCKET_NAME,
      Key: key,
    });
    return await getSignedUrl(s3Client, command, { expiresIn: 3600 });
  }
};