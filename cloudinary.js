
const CLOUDINARY_CLOUD_NAME = "arlowjcu";
const CLOUDINARY_UPLOAD_PRESET = "bahthy_receipts";

export async function uploadReceipt(file) {
  if (!file) {
    throw new Error("من فضلك اختر صورة الإيصال");
  }

  const allowedTypes = [
    "image/jpeg",
    "image/png",
    "image/webp"
  ];

  if (!allowedTypes.includes(file.type)) {
    throw new Error("الصورة يجب أن تكون JPG أو PNG أو WEBP");
  }

  const maxSize = 5 * 1024 * 1024;

  if (file.size > maxSize) {
    throw new Error("حجم الصورة يجب ألا يتجاوز 5 ميجابايت");
  }

  const formData = new FormData();

  formData.append("file", file);
  formData.append("upload_preset", CLOUDINARY_UPLOAD_PRESET);

  const response = await fetch(
    `https://api.cloudinary.com/v1_1/${CLOUDINARY_CLOUD_NAME}/image/upload`,
    {
      method: "POST",
      body: formData
    }
  );

  const result = await response.json();

  if (!response.ok) {
    throw new Error(
      result.error?.message || "فشل رفع صورة الإيصال"
    );
  }

  return {
    secure_url: result.secure_url,
    public_id: result.public_id
  };
}
