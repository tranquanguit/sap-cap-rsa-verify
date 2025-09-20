# Hướng dẫn tạo RSA 4096-bit key pair và certificate với OpenSSL

## 1. Tạo Private Key (RSA 4096-bit)

```bash
openssl genpkey -algorithm RSA -pkeyopt rsa_keygen_bits:4096 -out private.pem
```

## 2. Tạo Certificate self-signed (.cer) chứa Public Key

```bash
openssl req -x509 -new -key private.pem -sha256 -days 365 -out cert.cer \
  -subj "/CN=demo.example/O=Demo Company/C=VN"
```

## 3. Xuất Public Key

```bash
openssl x509 -in cert.cer -pubkey -noout > public.pem
```

## 4. Ký file (Sign)

```bash
openssl dgst -sha256 -sign private.pem -out data.sig banking-data-example.json
```

## 5. Chuyển chữ ký sang Base64

```bash
# Dùng OpenSSL để tránh khác biệt giữa `base64` của macOS/Linux
openssl base64 -in data.sig -out data.sig.b64
```

## 6. Verify chữ ký từ Base64

```bash
# Decode bằng OpenSSL (ổn định trên macOS/Linux)
openssl base64 -d -in data.sig.b64 -out temp.sig
# Verify
openssl dgst -sha256 -verify public.pem -signature temp.sig banking-data-example.json
# Xoá file tạm
rm -f temp.sig
```

> Ghi chú (macOS): nếu muốn dùng `/usr/bin/base64`, hãy dùng `base64 -D -i data.sig.b64 -o temp.sig` (hoặc `base64 --decode -i data.sig.b64 -o temp.sig`). Lỗi “Error reading signature file” thường do decode sai/ra file rỗng.
