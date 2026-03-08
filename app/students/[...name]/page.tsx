import { students } from '@/data/students';

export default async function StudentDetail({
  params,
}: {
  params: Promise<{ name: string[] }>;
}) {
  const { name } = await params;

  const student = students.find(
    (item) => item.slug.join('/') === name.join('/')
  );

  if (!student) {
    return <div className="p-10">Student topilmadi</div>;
  }

  return (
    <div className="flex flex-col mt-10 items-center justify-center border w-100 ml-141 rounded-[20px]">
      <div className="flex flex-col p-10 items-center justify-center w-100! h-50">
        <h1 className="text-gray-400">Detail page</h1>
        <h1 className="mb-4 text-5xl font-bold flex items-center justiyf-center">
          {student.name}
        </h1>

        <p>
          <strong>Sohasi:</strong> {student.group}
        </p>

        <p className="mt-2 text-lg">
          {student.debt > 0 ? `Debt: ${student.debt} so'm` : 'Qarzi yo‘q'}
        </p>
      </div>
    </div>
  );
}
