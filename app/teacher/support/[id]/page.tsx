const teachers = [
  { id: 1, name: 'Abdulloh', subject: 'Math', experience: '5 years' },
  { id: 2, name: 'Sardor', subject: 'Physics', experience: '3 years' },
  { id: 3, name: 'Malika', subject: 'English', experience: '4 years' },
];

export default async function TeacherDetail({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  const teacher = teachers.find((t) => t.id === Number(id));

  if (!teacher) {
    return <div>Teacher topilmadi</div>;
  }

  return (
    <div className="flex flex-col mt-10 items-center justify-center border w-100 ml-141 rounded-[20px]">
      <div className="flex flex-col p-10 items-center justify-center w-100! h-50">
        <h1 className="text-gray-400">Detail page</h1>
        <h1 className="mb-4 text-5xl font-bold">{teacher.name}</h1>

        <p>
          <strong>Sohasi:</strong> {teacher.subject}
        </p>

        <p>
          <strong>Tajribas:</strong> {teacher.experience}
        </p>
      </div>
    </div>
  );
}
