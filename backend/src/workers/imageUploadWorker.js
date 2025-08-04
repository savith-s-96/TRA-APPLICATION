const { Worker } = require("bullmq");
const { connection } = require("../config/redis");
const db = require("../config/db");
const sharp = require("sharp");
const path = require("path");
const fs = require("fs");

const UPLOAD_DIR = path.resolve("uploads");
const THUMB_DIR = path.join(UPLOAD_DIR, "thumbnails");

// Ensure thumbnails directory exists
if (!fs.existsSync(THUMB_DIR)) {
  fs.mkdirSync(THUMB_DIR, { recursive: true });
}

const imageUploadWorker = new Worker(
  "imageProcess",
  async (job) => {
    try {
      const { docId, filePath ,taskId} = job.data;

      // ✅ Generate thumbnail filename
      const fileName = path.basename(filePath);
      const thumbName = `thumb_${fileName}`;
      const thumbPath = path.join(THUMB_DIR, thumbName);

      // ✅ Create thumbnail
      await sharp(filePath).resize(256).toFile(thumbPath);

      // ✅ Public URL
      const publicThumbUrl = `/uploads/thumbnails/${thumbName}`;

      // ✅ Update database with correct column
      await db("task_documents")
        .where("doc_id", docId)
        .update({
          thumbnail_url: publicThumbUrl, // ✅ fixed
          status: "completed",
        });

      console.log(`✅ Thumbnail generated for document ${docId}`);

    if (global.io) {
    global.io.emit("imageProcessed", {
        taskId,   
        docId,
        thumbnail_url: publicThumbUrl
    });
}


      return { success: true, thumbnail_url: publicThumbUrl };

    } catch (error) {
      console.error("❌ Image processing failed:", error);
      throw error;
    }
  },
  { connection }
);

module.exports = imageUploadWorker;
