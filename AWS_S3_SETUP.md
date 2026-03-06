# AWS S3 Image Upload Setup

## Prerequisites

1. ✅ AWS Account created
2. ✅ S3 Bucket created

## Steps to Configure

### 1. Get Your AWS Credentials

You need:
- **AWS Access Key ID**
- **AWS Secret Access Key**
- **Bucket Name**
- **Region** (e.g., `us-east-1`, `ap-south-1`)

**How to get credentials:**
1. Go to AWS Console → IAM → Users
2. Select your user (or create one)
3. Go to "Security credentials" tab
4. Click "Create access key"
5. Choose "Application running outside AWS"
6. Copy the **Access Key ID** and **Secret Access Key** (save it securely - you won't see it again!)

### 2. Configure S3 Bucket Permissions

Your bucket needs to allow public read access for images:

**Bucket Policy** (replace `YOUR-BUCKET-NAME`):
```json
{
  "Version": "2012-10-17",
  "Statement": [
    {
      "Sid": "PublicReadGetObject",
      "Effect": "Allow",
      "Principal": "*",
      "Action": "s3:GetObject",
      "Resource": "arn:aws:s3:::YOUR-BUCKET-NAME/*"
    }
  ]
}
```

**CORS Configuration** (if needed):
```json
[
  {
    "AllowedHeaders": ["*"],
    "AllowedMethods": ["GET", "PUT", "POST", "DELETE"],
    "AllowedOrigins": ["*"],
    "ExposeHeaders": []
  }
]
```

**Block Public Access Settings:**
- Uncheck "Block all public access" (or at least allow "Block public access to buckets and objects granted through new public bucket or access point policies")

### 3. IAM User Permissions

Your IAM user needs these permissions:
- `s3:PutObject` (to upload)
- `s3:DeleteObject` (to delete)
- `s3:GetObject` (optional, for reading)

**Minimal IAM Policy** (replace `YOUR-BUCKET-NAME`):
```json
{
  "Version": "2012-10-17",
  "Statement": [
    {
      "Effect": "Allow",
      "Action": [
        "s3:PutObject",
        "s3:DeleteObject",
        "s3:GetObject"
      ],
      "Resource": "arn:aws:s3:::YOUR-BUCKET-NAME/*"
    }
  ]
}
```

### 4. Add Credentials to `.env`

Copy `.env.example` to `.env` (if not exists) and add:

```env
AWS_ACCESS_KEY_ID=AKIAIOSFODNN7EXAMPLE
AWS_SECRET_ACCESS_KEY=wJalrXUtnFEMI/K7MDENG/bPxRfiCYEXAMPLEKEY
AWS_REGION=us-east-1
AWS_S3_BUCKET_NAME=nyfio-products
```

**Replace with your actual values!**

### 5. Test the Setup

1. Restart your dev server: `npm run dev`
2. Go to `/admin/products/new`
3. Try uploading an image
4. Check your S3 bucket - you should see files in `products/` folder

## File Structure in S3

Images are stored as:
```
products/1234567890-filename.jpg
products/1234567891-another-image.png
```

The URL format will be:
```
https://your-bucket-name.s3.region.amazonaws.com/products/1234567890-filename.jpg
```

## Troubleshooting

**Error: "AWS_S3_BUCKET_NAME is not configured"**
- Check `.env` file has `AWS_S3_BUCKET_NAME`
- Restart dev server after adding env vars

**Error: "Access Denied"**
- Check IAM user has `s3:PutObject` permission
- Check bucket policy allows uploads

**Error: "InvalidAccessKeyId"**
- Verify `AWS_ACCESS_KEY_ID` is correct
- Verify `AWS_SECRET_ACCESS_KEY` is correct

**Images not loading publicly**
- Check bucket has public read access
- Check bucket policy allows `s3:GetObject` for public

## Security Notes

- ⚠️ Never commit `.env` file to git
- ⚠️ Use environment-specific credentials (dev/staging/prod)
- ⚠️ Consider using AWS IAM roles in production (instead of access keys)
- ⚠️ Limit IAM permissions to only what's needed
