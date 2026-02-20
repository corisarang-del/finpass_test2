import sharp from 'sharp';
import fs from 'fs';
import path from 'path';

const images = [
  { input: 'hero-data.png', output: 'hero-data.webp' },
  { input: 'hero-future.png', output: 'hero-future.webp' },
  { input: 'hero-path.png', output: 'hero-path.webp' },
];

const outputDir = 'public/images';

// 출력 디렉토리 생성
if (!fs.existsSync(outputDir)) {
  fs.mkdirSync(outputDir, { recursive: true });
}

async function optimizeImage({ input, output }) {
  const inputPath = input;
  const outputPath = path.join(outputDir, output);

  // 원본 파일 크기
  const originalSize = fs.statSync(inputPath).size;

  // WebP로 변환 및 최적화
  await sharp(inputPath)
    .resize(1920, 1080, { // 1080p로 리사이즈 (너무 큰 이미지 방지)
      fit: 'inside',
      withoutEnlargement: true,
    })
    .webp({
      quality: 80, // 80% 품질 (시각적 차이 거의 없음)
      effort: 6,   // 압축 노력 (0-6)
    })
    .toFile(outputPath);

  // 최적화된 파일 크기
  const optimizedSize = fs.statSync(outputPath).size;
  const reduction = ((1 - optimizedSize / originalSize) * 100).toFixed(1);

  console.log(`✅ ${input}`);
  console.log(`   원본: ${(originalSize / 1024 / 1024).toFixed(2)}MB`);
  console.log(`   최적화: ${(optimizedSize / 1024).toFixed(1)}KB (${reduction}% 감소)`);
}

async function main() {
  console.log('🖼️ 이미지 최적화 시작...\n');

  for (const img of images) {
    await optimizeImage(img);
  }

  console.log('\n✨ 모든 이미지 최적화 완료!');
}

main().catch(console.error);
