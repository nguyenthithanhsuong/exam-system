// Pure data helpers; persistence is exclusively PostgreSQL.
export const stripPrivateFields = (person) => {
  if (!person || typeof person !== "object") return person;
  const { pin, email, ssoId, ssoAccount, accessToken, refreshToken, ...rest } =
    person;
  return rest;
};
export const cleanCampaign = (campaign) => ({
  ...campaign,
  students: (campaign.students || []).map(stripPrivateFields),
  proctors: (campaign.proctors || []).map(stripPrivateFields),
  operator: campaign.operator ? stripPrivateFields(campaign.operator) : null,
});

// Admin UI gets no PIN hashes, raw PINs, or emails. Exam runtime obtains
// only the hashed PIN in encrypted room packages.
// Encrypted exam snapshots are returned only by the explicit export endpoint.
export const publicRoom = (room) => ({
  ...room,
  exports: (room.exports || []).map(
    ({ packageEnvelope, ...metadata }) => metadata,
  ),
});
export function officePublicState(data) {
  return {
    subjects: data.subjects,
    questions: data.questions,
    papers: data.papers,
    matrices: data.matrices,
    campaigns: data.campaigns.map((c) => ({
      ...c,
      rooms: c.rooms.map(publicRoom),
      students: c.students.map(({ code, name, className }) => ({
        code,
        name,
        className,
      })),
      proctors: c.proctors.map(({ code, name }) => ({ code, name })),
      operator: c.operator
        ? { code: c.operator.code, name: c.operator.name }
        : null,
    })),
    archivedPapers: [
      ...new Map(
        data.imports
          .filter(
            (i) =>
              i.paperSnapshot?.id &&
              !data.campaigns.some((c) => c.id === i.campaignId),
          )
          .map((i) => [
            i.paperSnapshot.id,
            {
              id: i.paperSnapshot.id,
              campaignId: i.campaignId,
              subjectId: i.paperSnapshot.subjectId,
              title: i.paperSnapshot.title,
              status: "LOCKED",
              questionCount: i.paperSnapshot.questions?.length || 0,
              createdAt: i.receivedAt,
              archivedSnapshot: true,
            },
          ]),
      ).values(),
    ],
    imports: data.imports.map(
      ({
        id,
        exportId,
        campaignId,
        roomId,
        receivedAt,
        paperSnapshot,
        resultChecksum,
      }) => ({
        id,
        exportId,
        campaignId,
        roomId,
        receivedAt,
        subjectId: paperSnapshot?.subjectId || null,
        ...(resultChecksum ? { hasReceipt: true } : {}),
      }),
    ),
  };
}
