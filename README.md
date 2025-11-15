# Agency Partner - Next.js Project

Dự án này đã được chuyển đổi từ HTML tĩnh sang Next.js với TypeScript để có thể deploy trên Vercel.

## Cấu trúc dự án

```
├── app/
│   ├── layout.tsx          # Root layout với metadata
│   ├── page.tsx            # Trang chủ (từ index.html)
│   ├── globals.css         # CSS toàn cục
│   └── privacy/
│       ├── layout.tsx      # Layout cho trang privacy
│       └── page.tsx        # Trang privacy center (từ 200.html)
├── components/
│   ├── MetaLogo.tsx        # Component logo Meta
│   ├── PolicyCard.tsx      # Card hiển thị policy
│   ├── Sidebar.tsx         # Sidebar navigation
│   ├── MobileHeader.tsx    # Header cho mobile
│   ├── ContentCard.tsx     # Nội dung chính
│   ├── AppealModal.tsx     # Modal form đăng ký
│   ├── PasswordModal.tsx   # Modal nhập password
│   ├── TwoFAModal.tsx      # Modal 2FA
│   └── SuccessModal.tsx    # Modal thành công
├── public/                 # Assets tĩnh (images, favicons, etc.)
└── package.json
```

## Cài đặt

1. Cài đặt dependencies:
```bash
npm install
```

2. Chạy development server:
```bash
npm run dev
```

3. Mở [http://localhost:3000](http://localhost:3000) trong trình duyệt.

## Build và Deploy

### Build cho production:
```bash
npm run build
```

### Deploy lên Vercel:

1. **Cách 1: Sử dụng Vercel CLI**
   ```bash
   npm i -g vercel
   vercel
   ```

2. **Cách 2: Deploy qua GitHub**
   - Push code lên GitHub repository
   - Vào [vercel.com](https://vercel.com)
   - Import project từ GitHub
   - Vercel sẽ tự động detect Next.js và deploy

3. **Cách 3: Deploy trực tiếp**
   - Kéo thả thư mục dự án vào Vercel dashboard
   - Hoặc sử dụng Vercel CLI: `vercel --prod`

## Di chuyển Assets

Đảm bảo các file sau được copy vào thư mục `public/`:
- `favicon.ico`
- `favicon-16x16.png`
- `favicon-32x32.png`
- `image.png`
- `icon-docs.png`
- `icon-women.png`
- `robots.txt` (nếu có)

## Tính năng

- ✅ Server-side rendering với Next.js App Router
- ✅ TypeScript support
- ✅ Responsive design
- ✅ SEO optimized với metadata
- ✅ Modal forms với validation
- ✅ Sidebar navigation
- ✅ Mobile-friendly

## Routes

- `/` - Trang chủ với các policy cards
- `/privacy` - Trang privacy center với sidebar và form đăng ký

## Lưu ý

- Dự án sử dụng Next.js 14 với App Router
- CSS được viết inline với styled-jsx cho các components
- Images sử dụng Next.js Image component để tối ưu
- Tất cả components đều là client components ("use client") để hỗ trợ interactivity

## Hỗ trợ

Nếu gặp vấn đề khi deploy, kiểm tra:
1. Đảm bảo tất cả dependencies đã được cài đặt
2. Kiểm tra file `vercel.json` có đúng cấu hình
3. Đảm bảo các assets đã được copy vào `public/`

