# NestJS Image Upload API with Cloudflare R2

This project is a NestJS backend application that handles image uploads using Cloudflare R2 Object Storage.

---

## 📋 Features

- File uploading via `multipart/form-data`.
- Integration with Cloudflare R2 using `@aws-sdk/client-s3`.
- Auto-configured runtime loading of environment variables.
- Direct output of public URLs for uploaded images.

---

## 🛠️ Tech Stack

- **Framework**: [NestJS](https://nestjs.com/)
- **SDK**: [@aws-sdk/client-s3](https://github.com/aws/aws-sdk-js-v3)
- **Database (optional)**: Prisma
- **Storage**: Cloudflare R2

---

## 🚀 Setup & Installation

### 1. Install Dependencies
```bash
npm install
```

### 2. Configure Environment Variables
Create a `.env` file in the root of your project:
```env
R2_ACCOUNT_ID=your_cloudflare_account_id
R2_ACCESS_KEY_ID=your_access_key_id
R2_SECRET_ACCESS_KEY=your_secret_access_key
R2_BUCKET_NAME=testing
R2_PUBLIC_URL=https://pub-xxxxxxxxxxxxxxxx.r2.dev
```

### 3. Start the Server
```bash
npm run start:dev
```
The server will start on [http://localhost:3000](http://localhost:3000).

---

## 🧪 Testing Uploads

You can upload a test image using `curl`:

```bash
curl -X POST http://localhost:3000/upload \
  -F "file=@/path/to/your/image.png"
```

### Expected Response
```json
{
  "url": "https://pub-xxxxxxxxxxxxxxxx.r2.dev/images/1784091305864-image.png"
}
```

---

## 🌐 Cloudflare R2 Setup Guide
For step-by-step instructions on creating a bucket, generating API tokens, and enabling public access in Cloudflare, refer to the [Cloudflare R2 Setup Guide](file:///Users/pratibha875695gmail.com/.gemini/antigravity-ide/brain/2871b0b4-5b52-4ee1-81cb-48c12850feff/cloudflare_setup.md).
