import { mkdtemp, readFile, rm } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { ForbiddenException, NotFoundException } from '@nestjs/common';
import { PrototypeService } from './prototype.service';

describe('Minh chứng sự cố Giám thị', () => {
  const user = { id: 'user-gt', full_name: 'Giám thị kiểm thử', roles: ['GT'] };
  const fileId = 'e41eb08f-5578-4f8c-8395-88ca642385d8';
  const png = Buffer.from([137,80,78,71,13,10,26,10,0,1,2,3]);
  const form = { registrationId: 'reg-1', type: 'INCIDENT', note: 'Sự cố kiểm thử',
    attachment: { filename: 'log.png', mimeType: 'image/png', base64: png.toString('base64') } };

  it('lưu và đọc lại minh chứng qua đúng quyền người gửi, không ghi tên file làm đường dẫn', async () => {
    const dir = await mkdtemp(join(tmpdir(), 'proctor-evidence-'));
    const saved: { id?: string; file?: Record<string, unknown>; event?: { proctor_id: string; detail: Record<string, unknown> } } = {};
    const service = Object.create(PrototypeService.prototype) as PrototypeService;
    Object.assign(service, {
      gradingUploadDirectory: () => dir,
      proctor: async () => user,
      user: async () => user,
      requireLiveRoom: async () => undefined,
      db: {
        examRegistrations: { findFirst: async () => ({ id: 'reg-1', exam_attempts_registration_id_rel: null }) },
        lecturers: { findUnique: async () => ({ id: 'lecturer-gt' }) },
        files: { findFirst: async ({ where }: any) => where.file_type === 'PROCTOR_INCIDENT' ? saved.file : null },
        roomEvents: { findUnique: async () => saved.event },
        $transaction: async (cb: any) => cb({
          files: { create: async ({ data }: any) => { saved.file = data; saved.id = data.id; } },
          roomEvents: { create: async ({ data }: any) => { saved.event = { ...data, detail: data.detail }; return data; } },
        }),
      },
    });
    try {
      const result = await service.addRoomEvent('', 'room-1', form);
      expect((result.detail as unknown as {attachment:{filename:string}}).attachment.filename).toBe('log.png');
      expect(saved.file?.file_type).toBe('PROCTOR_INCIDENT');
      expect(saved.file?.storage_key).toMatch(/^proctor-incidents\/[0-9a-f-]{36}$/);
      const stored = await readFile(join(dir, 'proctor', String(saved.id)));
      expect(stored).toEqual(png);
      const downloaded = await service.proctorIncidentAttachment('', 'event-1');
      expect(Buffer.from(downloaded.base64, 'base64')).toEqual(png);
    } finally { await rm(dir, { recursive: true, force: true }); }
  });

  it('không cho giám thị khác đọc file, ngay cả khi biết mã sự cố', async () => {
    const queryFile = jest.fn();
    const service = Object.create(PrototypeService.prototype) as PrototypeService;
    Object.assign(service, {
      user: async () => ({ id: 'user-other', roles: ['GT'] }),
      db: {
        roomEvents: { findUnique: async () => ({ proctor_id: 'lecturer-gt', detail: { actor: 'user-gt', attachment: { fileId } } }) },
        lecturers: { findUnique: async () => ({ id: 'lecturer-other' }) },
        files: { findFirst: queryFile },
      },
    });
    await expect(service.proctorIncidentAttachment('', 'event-1')).rejects.toThrow(ForbiddenException);
    expect(queryFile).not.toHaveBeenCalled();
  });

  it('không cho dùng endpoint Giám thị để đọc file chấm thi', async () => {
    const service = Object.create(PrototypeService.prototype) as PrototypeService;
    Object.assign(service, {
      user: async () => ({ id: 'office', roles: ['KT'] }),
      db: { roomEvents: { findUnique: async () => ({ proctor_id: null, detail: { source: 'GRADING', attachment: { fileId } } }) } },
    });
    await expect(service.proctorIncidentAttachment('', 'event-1')).rejects.toThrow(NotFoundException);
  });
});
