import { PrototypeService } from './prototype.service';

// File-content validation does not need a database or an HTTP server.
describe('Minh chứng sự cố chấm tự luận', () => {
  const parser = (Object.create(PrototypeService.prototype) as PrototypeService) as unknown as {
    decodeGradingAttachment: (value: unknown) => { filename: string; mimeType: string; buffer: Buffer; checksum: string } | null;
  };
  const png = Buffer.from([137,80,78,71,13,10,26,10,0,1,2,3]);
  it('cho phép gửi báo cáo không đính kèm', () => {
    expect(parser.decodeGradingAttachment(undefined)).toBeNull();
  });
  it('cho phép PNG có chữ ký đúng, tính checksum', () => {
    const value = parser.decodeGradingAttachment({ filename: 'minh-chung.png', mimeType: 'image/png', base64: png.toString('base64') });
    expect(value?.buffer).toEqual(png);
    expect(value?.checksum).toMatch(/^[a-f0-9]{64}$/);
  });
  it('không cho phép khai sai MIME/extension hoặc giả mạo dữ liệu ảnh', () => {
    expect(() => parser.decodeGradingAttachment({ filename: 'a.jpg', mimeType: 'image/png', base64: png.toString('base64') })).toThrow();
    expect(() => parser.decodeGradingAttachment({ filename: 'a.pdf', mimeType: 'application/pdf', base64: png.toString('base64') })).toThrow();
  });
  it('không cho phép file vượt 2 MiB, base64 bị hỏng hoặc loại không hỗ trợ', () => {
    expect(() => parser.decodeGradingAttachment({ filename: 'a.txt', mimeType: 'text/plain', base64: Buffer.alloc(2*1024*1024+1, 65).toString('base64') })).toThrow();
    expect(() => parser.decodeGradingAttachment({ filename: 'a.txt', mimeType: 'text/plain', base64: '%%%?' })).toThrow();
    expect(() => parser.decodeGradingAttachment({ filename: 'a.svg', mimeType: 'image/svg+xml', base64: png.toString('base64') })).toThrow();
  });
});
